
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { Country, Leader, LeaderTerm, Metric, Observation } from '../types';

const DATA_DIR = path.join(process.cwd(), '../CivicReportCard_mvp_dataset');
const OUT_FILE = path.join(process.cwd(), 'src/data/mvp-data.json');

// Interface for the raw CSV data (strings)
interface RawCountry { country_id: string; name: string; iso3: string; iso2: string; }
interface RawLeader { leader_id: string; name: string; country_id: string; office: string; }
interface RawTerm { term_id: string; leader_id: string; term_label: string; start_date: string; end_date: string; source_url: string; }
interface RawMetric { metric_id: string; pillar: string; name: string; unit: string; source_system: string; indicator_code: string; }
interface RawObservation { country_id: string; metric_id: string; year: string; value: string; source_system: string; source_url: string; notes: string; }

async function main() {
    console.log(`Processing CSVs from ${DATA_DIR}...`);

    // 1. Countries
    const countriesCsv = fs.readFileSync(path.join(DATA_DIR, 'countries_mvp.csv'), 'utf-8');
    const rawCountries = parse(countriesCsv, { columns: true, skip_empty_lines: true }) as RawCountry[];
    const countries: Country[] = rawCountries.map(c => ({
        id: c.country_id,
        name: c.name,
        iso3: c.iso3,
        iso2: c.iso2,
        // Flag URL requires manual mapping or external service, using placeholder for now if needed, or undefined
    }));

    // 2. Leaders
    const leadersCsv = fs.readFileSync(path.join(DATA_DIR, 'leaders_mvp.csv'), 'utf-8');
    const rawLeaders = parse(leadersCsv, { columns: true, skip_empty_lines: true }) as RawLeader[];
    const leaders: Leader[] = rawLeaders.map(l => ({
        id: l.leader_id,
        name: l.name,
        countryId: l.country_id,
        office: l.office,
        active: true // Defaulting to true, will refine logic later if needed
    }));

    // 3. Leader Terms
    const termsCsv = fs.readFileSync(path.join(DATA_DIR, 'leader_terms_mvp.csv'), 'utf-8');
    const rawTerms = parse(termsCsv, { columns: true, skip_empty_lines: true }) as RawTerm[];
    const terms: LeaderTerm[] = rawTerms.map(t => ({
        id: t.term_id,
        leaderId: t.leader_id,
        label: t.term_label,
        startDate: t.start_date,
        endDate: t.end_date || null,
        sourceUrl: t.source_url
    }));

    // 4. Metrics
    const metricsCsv = fs.readFileSync(path.join(DATA_DIR, 'metrics_mvp.csv'), 'utf-8');
    const rawMetrics = parse(metricsCsv, { columns: true, skip_empty_lines: true }) as RawMetric[];
    const metrics: Metric[] = rawMetrics.map(m => ({
        id: m.metric_id,
        category: m.pillar as any, // "prosperity_stability" etc.
        label: m.name,
        unit: m.unit,
        sourceSystem: m.source_system,
        indicatorCode: m.indicator_code
    }));

    // 5. Observations
    const obsCsv = fs.readFileSync(path.join(DATA_DIR, 'observations_mvp.csv'), 'utf-8');
    const rawObs = parse(obsCsv, { columns: true, skip_empty_lines: true }) as RawObservation[];
    const observations: Observation[] = rawObs.map(o => ({
        countryId: o.country_id,
        metricId: o.metric_id,
        year: parseInt(o.year, 10),
        value: parseFloat(o.value),
        sourceSystem: o.source_system,
        sourceUrl: o.source_url,
        notes: o.notes
    }));

    const output = {
        countries,
        leaders,
        terms,
        metrics,
        observations
    };

    // Ensure output dir exists
    const outDir = path.dirname(OUT_FILE);
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }

    fs.writeFileSync(OUT_FILE, JSON.stringify(output, null, 2));
    console.log(`Successfully generated ${OUT_FILE}`);
    console.log(`Stats: ${countries.length} Countries, ${leaders.length} Leaders, ${terms.length} Terms, ${metrics.length} Metrics, ${observations.length} Observations.`);
}

main().catch(console.error);
