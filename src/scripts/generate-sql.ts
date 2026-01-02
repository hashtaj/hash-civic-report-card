
import fs from 'fs';
import path from 'path';
import data from '../data/mvp-data.json';

const OUTPUT_FILE = path.join(process.cwd(), 'supabase_setup.sql');

function escape(str: string | null | undefined): string {
    if (str === null || str === undefined) return 'NULL';
    // Single quotes must be escaped as ''
    return `'${str.replace(/'/g, "''")}'`;
}

function generateSQL() {
    let sql = `-- Supabase Setup File
-- Generated automatically
-- Run this in your Supabase SQL Editor to create tables and seed data.

-- 1. CLEANUP (Optional: Remove existing tables)
DROP TABLE IF EXISTS "Observation" CASCADE;
DROP TABLE IF EXISTS "Metric" CASCADE;
DROP TABLE IF EXISTS "LeaderTerm" CASCADE;
DROP TABLE IF EXISTS "Leader" CASCADE;
DROP TABLE IF EXISTS "Country" CASCADE;

-- 2. CREATE TABLES

CREATE TABLE "Country" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "iso3" TEXT NOT NULL,
    "iso2" TEXT NOT NULL,
    "flagUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Country_iso3_key" ON "Country"("iso3");
CREATE UNIQUE INDEX "Country_iso2_key" ON "Country"("iso2");

CREATE TABLE "Leader" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "countryId" TEXT NOT NULL,
    "office" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL,
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Leader_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Leader_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "LeaderTerm" (
    "id" TEXT NOT NULL,
    "leaderId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "sourceUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeaderTerm_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "LeaderTerm_leaderId_fkey" FOREIGN KEY ("leaderId") REFERENCES "Leader"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "Metric" (
    "id" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "sourceSystem" TEXT NOT NULL,
    "indicatorCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Metric_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Observation" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "countryId" TEXT NOT NULL,
    "metricId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "sourceUrl" TEXT,
    "notes" TEXT,
    "sourceSystem" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Observation_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Observation_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Observation_metricId_fkey" FOREIGN KEY ("metricId") REFERENCES "Metric"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "Observation_countryId_metricId_year_key" ON "Observation"("countryId", "metricId", "year");

-- 2.5 ENABLE RLS & POLICIES
-- We enable RLS and allow public read access so the App (using anon key) can fetch data.

ALTER TABLE "Country" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Country" ON "Country";
CREATE POLICY "Public Read Country" ON "Country" FOR SELECT USING (true);

ALTER TABLE "Leader" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Leader" ON "Leader";
CREATE POLICY "Public Read Leader" ON "Leader" FOR SELECT USING (true);

ALTER TABLE "LeaderTerm" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read LeaderTerm" ON "LeaderTerm";
CREATE POLICY "Public Read LeaderTerm" ON "LeaderTerm" FOR SELECT USING (true);

ALTER TABLE "Metric" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Metric" ON "Metric";
CREATE POLICY "Public Read Metric" ON "Metric" FOR SELECT USING (true);

ALTER TABLE "Observation" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Observation" ON "Observation";
CREATE POLICY "Public Read Observation" ON "Observation" FOR SELECT USING (true);

-- 3. INSERT DATA

BEGIN;

`;

    // Countries
    data.countries.forEach(c => {
        sql += `INSERT INTO "Country" ("id", "name", "iso3", "iso2", "flagUrl", "updatedAt") VALUES (${escape(c.id)}, ${escape(c.name)}, ${escape(c.iso3)}, ${escape(c.iso2)}, ${escape(c.flagUrl)}, NOW());\n`;
    });

    // Leaders
    data.leaders.forEach(l => {
        sql += `INSERT INTO "Leader" ("id", "name", "countryId", "office", "active", "imageUrl", "updatedAt") VALUES (${escape(l.id)}, ${escape(l.name)}, ${escape(l.countryId)}, ${escape(l.office)}, ${l.active}, ${escape(l.imageUrl)}, NOW());\n`;
    });

    // Terms
    data.terms.forEach(t => {
        const endDate = t.endDate ? `'${t.endDate}T00:00:00.000Z'` : 'NULL';
        sql += `INSERT INTO "LeaderTerm" ("id", "leaderId", "label", "startDate", "endDate", "sourceUrl", "updatedAt") VALUES (${escape(t.id)}, ${escape(t.leaderId)}, ${escape(t.label)}, '${t.startDate}T00:00:00.000Z', ${endDate}, ${escape(t.sourceUrl)}, NOW());\n`;
    });

    // Metrics
    data.metrics.forEach(m => {
        sql += `INSERT INTO "Metric" ("id", "category", "label", "unit", "sourceSystem", "indicatorCode", "updatedAt") VALUES (${escape(m.id)}, ${escape(m.category)}, ${escape(m.label)}, ${escape(m.unit)}, ${escape(m.sourceSystem)}, ${escape(m.indicatorCode)}, NOW());\n`;
    });

    // Observations
    // Batch inserts for observations to avoid massive SQL size?
    // Actually, SQL editors handle 10k lines fine. We have ~300.
    // Wait, mvp-data.json has 35,000 lines... that's a lot of observations.
    // Let's verify observation count.

    // If observations are huge, we should chunk them.
    const obs = data.observations as any[];
    console.log(`Generating ${obs.length} observations...`);

    // Use multi-value insert for observations to be faster
    if (obs.length > 0) {
        // Chunk sizes of 1000
        const CHUNK_SIZE = 1000;
        for (let i = 0; i < obs.length; i += CHUNK_SIZE) {
            const chunk = obs.slice(i, i + CHUNK_SIZE);
            sql += `INSERT INTO "Observation" ("countryId", "metricId", "year", "value", "sourceUrl", "notes", "sourceSystem", "updatedAt") VALUES \n`;

            const values = chunk.map(o => {
                return `(${escape(o.countryId)}, ${escape(o.metricId)}, ${o.year}, ${o.value}, ${escape(o.sourceUrl)}, ${escape(o.notes)}, ${escape(o.sourceSystem)}, NOW())`;
            });

            sql += values.join(',\n') + ';\n';
        }
    }

    sql += `
COMMIT;
`;

    fs.writeFileSync(OUTPUT_FILE, sql);
    console.log(`Generated ${OUTPUT_FILE}`);
}

generateSQL();
