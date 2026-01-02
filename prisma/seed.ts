import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
    const dataPath = path.join(process.cwd(), 'src/data/mvp-data.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(rawData);

    console.log('Seeding Countries...');
    for (const country of data.countries) {
        await prisma.country.upsert({
            where: { id: country.id },
            update: {
                name: country.name,
                iso3: country.iso3,
                iso2: country.iso2,
                flagUrl: country.flagUrl,
            },
            create: {
                id: country.id,
                name: country.name,
                iso3: country.iso3,
                iso2: country.iso2,
                flagUrl: country.flagUrl,
            },
        });
    }

    console.log('Seeding Leaders...');
    for (const leader of data.leaders) {
        await prisma.leader.upsert({
            where: { id: leader.id },
            update: {
                name: leader.name,
                countryId: leader.countryId,
                office: leader.office,
                active: leader.active,
                imageUrl: leader.imageUrl,
            },
            create: {
                id: leader.id,
                name: leader.name,
                countryId: leader.countryId,
                office: leader.office,
                active: leader.active,
                imageUrl: leader.imageUrl,
            },
        });
    }

    console.log('Seeding Leader Terms...');
    if (data.terms) {
        for (const term of data.terms) {
            await prisma.leaderTerm.upsert({
                where: { id: term.id },
                update: {
                    leaderId: term.leaderId,
                    label: term.label,
                    startDate: new Date(term.startDate),
                    endDate: term.endDate ? new Date(term.endDate) : null,
                    sourceUrl: term.sourceUrl,
                },
                create: {
                    id: term.id,
                    leaderId: term.leaderId,
                    label: term.label,
                    startDate: new Date(term.startDate),
                    endDate: term.endDate ? new Date(term.endDate) : null,
                    sourceUrl: term.sourceUrl,
                },
            });
        }
    }

    console.log('Seeding Metrics...');
    for (const metric of data.metrics) {
        await prisma.metric.upsert({
            where: { id: metric.id },
            update: {
                category: metric.category,
                label: metric.label,
                unit: metric.unit,
                sourceSystem: metric.sourceSystem,
                indicatorCode: metric.indicatorCode,
            },
            create: {
                id: metric.id,
                category: metric.category,
                label: metric.label,
                unit: metric.unit,
                sourceSystem: metric.sourceSystem,
                indicatorCode: metric.indicatorCode,
            },
        });
    }

    console.log('Seeding Observations...');

    let obsCount = 0;
    for (const obs of data.observations) {
        await prisma.observation.upsert({
            where: {
                countryId_metricId_year: {
                    countryId: obs.countryId,
                    metricId: obs.metricId,
                    year: obs.year,
                }
            },
            update: {
                value: obs.value,
                sourceUrl: obs.sourceUrl,
                notes: obs.notes,
                sourceSystem: obs.sourceSystem,
            },
            create: {
                countryId: obs.countryId,
                metricId: obs.metricId,
                year: obs.year,
                value: obs.value,
                sourceUrl: obs.sourceUrl,
                notes: obs.notes,
                sourceSystem: obs.sourceSystem,
            },
        });
        obsCount++;
        if (obsCount % 500 === 0) console.log(`Processed ${obsCount} observations...`);
    }

    console.log('Seeding completed.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
