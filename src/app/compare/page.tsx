
import { getAllEntities, getEntityPerformance, EntityType } from "@/services/data-service";
import { CompareView } from "@/components/compare-view";

interface PageProps {
    searchParams: Promise<{
        aId?: string;
        aType?: EntityType;
        bId?: string;
        bType?: EntityType;
    }>;
}

export default async function ComparePage({ searchParams }: PageProps) {
    const params = await searchParams;
    const { aId, aType, bId, bType } = params;

    const entities = await getAllEntities();

    let comparisonData: any[] = [];

    if (aId && aType && bId && bType) {
        const perfA = await getEntityPerformance(aId, aType);
        const perfB = await getEntityPerformance(bId, bType);

        // Find common metrics and merge data
        comparisonData = perfA
            .filter(itemA => perfB.some(itemB => itemB.metric.id === itemA.metric.id))
            .map(itemA => {
                const itemB = perfB.find(i => i.metric.id === itemA.metric.id)!;

                // Merge observations by year
                const allYears = new Set([
                    ...itemA.data.map(o => o.year),
                    ...itemB.data.map(o => o.year)
                ]);

                const mergedData = Array.from(allYears).sort().map(year => {
                    const obsA = itemA.data.find(o => o.year === year);
                    const obsB = itemB.data.find(o => o.year === year);
                    return {
                        year,
                        valA: obsA?.value,
                        valB: obsB?.value
                    };
                });

                return {
                    metricLabel: itemA.metric.label,
                    unit: itemA.metric.unit === "percent" ? "%" : itemA.metric.unit === "usd" ? "$" : "",
                    data: mergedData
                };
            });
    }

    return (
        <CompareView
            entities={entities}
            comparisonData={comparisonData}
            initialSelection={{ aId, aType, bId, bType }}
        />
    );
}
