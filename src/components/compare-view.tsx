"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { EntityOption, EntityType } from "@/services/data-service";
import { MetricChart } from "@/components/metric-chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface ComparisonData {
    metricLabel: string;
    unit: string;
    data: any[];
}

interface CompareViewProps {
    entities: EntityOption[];
    comparisonData: ComparisonData[]; // Pre-calculated on server or passed down
    initialSelection: {
        aId?: string;
        aType?: EntityType;
        bId?: string;
        bType?: EntityType;
    };
}

export function CompareView({ entities, comparisonData, initialSelection }: CompareViewProps) {
    const router = useRouter();

    const [aId, setAId] = useState<string | undefined>(initialSelection.aId);
    const [bId, setBId] = useState<string | undefined>(initialSelection.bId);

    // Helper to find entity by ID to get its type (since Select only gives value)
    const getEntity = (id: string) => entities.find(e => e.id === id);

    const handleCompare = () => {
        if (!aId || !bId) return;
        const entA = getEntity(aId);
        const entB = getEntity(bId);

        if (entA && entB) {
            const params = new URLSearchParams();
            params.set('aId', entA.id);
            params.set('aType', entA.type);
            params.set('bId', entB.id);
            params.set('bType', entB.type);
            router.push(`/compare?${params.toString()}`);
        }
    };

    const entityA = aId ? getEntity(aId) : null;
    const entityB = bId ? getEntity(bId) : null;

    return (
        <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center p-6 bg-card rounded-xl border border-border shadow-sm">

                {/* Selector A */}
                <div className="flex flex-col gap-2 w-full md:w-1/3">
                    <label className="text-sm font-medium text-muted-foreground">Entity 1</label>
                    <Select onValueChange={setAId} defaultValue={aId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Leader or Country" />
                        </SelectTrigger>
                        <SelectContent>
                            {entities.map(e => (
                                <SelectItem key={e.id} value={e.id}>
                                    {e.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center justify-center pt-6">
                    <span className="material-symbols-outlined text-muted-foreground">compare_arrows</span>
                </div>

                {/* Selector B */}
                <div className="flex flex-col gap-2 w-full md:w-1/3">
                    <label className="text-sm font-medium text-muted-foreground">Entity 2</label>
                    <Select onValueChange={setBId} defaultValue={bId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Leader or Country" />
                        </SelectTrigger>
                        <SelectContent>
                            {entities.map(e => (
                                <SelectItem key={e.id} value={e.id}>
                                    {e.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-end h-full pt-6">
                    <Button onClick={handleCompare} disabled={!aId || !bId}>
                        Compare
                    </Button>
                </div>
            </div>

            {/* Results */}
            {comparisonData.length > 0 ? (
                <div className="grid grid-cols-1 gap-8">
                    {comparisonData.map((chart, idx) => (
                        <MetricChart
                            key={idx}
                            title={chart.metricLabel}
                            unit={chart.unit}
                            data={chart.data}
                            dataKeys={[
                                { key: "valA", color: "var(--primary)", label: entityA?.name || "Entity 1" },
                                { key: "valB", color: "var(--destructive)", label: entityB?.name || "Entity 2" }
                            ]}
                            className="border shadow-sm"
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                    <span className="material-symbols-outlined text-4xl mb-4 opacity-50">bar_chart_4_bars</span>
                    <p>Select two entities to compare their performance metrics.</p>
                </div>
            )}
        </div>
    );
}
