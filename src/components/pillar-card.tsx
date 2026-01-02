"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkline } from "./sparkline"
import { MetricChart } from "./metric-chart"
import { Metric } from "@/types"
import { Button } from "@/components/ui/button"

interface MetricSummary {
    metric: Metric
    value: string
    trend: "up" | "down" | "neutral"
    change: string
    history: { year: number; value: number }[]
}

interface PillarCardProps {
    title: string
    score: number // 0-100
    grade: string // A, B, C
    description: string
    metrics: MetricSummary[]
    className?: string
}

export function PillarCard({ title, score, grade, description, metrics, className }: PillarCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [aiSummary, setAiSummary] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const gradeColor =
        grade === "A" ? "text-green-500" :
            grade === "B" ? "text-yellow-500" :
                grade === "C" ? "text-orange-500" : "text-red-500";

    const toggleExpand = () => setIsExpanded(!isExpanded);

    const generateSummary = () => {
        setIsGenerating(true);
        // Mock AI Streaming effect
        const text = `Based on the data for ${title}, there is a ${metrics[0]?.trend === 'up' ? 'positive' : 'mixed'} trend. Key drivers include ${metrics[0]?.metric.label}, which has moved ${metrics[0]?.change}. However, consistency across all ${metrics.length} metrics varies. The ${grade} grade reflects this performance.`;

        let i = 0;
        setAiSummary("");
        const interval = setInterval(() => {
            setAiSummary(prev => text.slice(0, i));
            i++;
            if (i > text.length) {
                clearInterval(interval);
                setIsGenerating(false);
            }
        }, 20);
    };

    return (
        <Card
            className={` h-fit transition-all duration-300 border-t-4 ${className} ${grade === "A" ? "border-t-green-500" : grade === "B" ? "border-t-yellow-500" : "border-t-red-500"} cursor-pointer hover:shadow-md`}
            onClick={(e) => {
                // Don't toggle if clicking buttons inside
                if ((e.target as HTMLElement).tagName !== 'BUTTON') {
                    toggleExpand();
                }
            }}
        >
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-bold flex items-center gap-2">
                            {title}
                            <span className={`text-xs font-normal px-2 py-0.5 rounded-full bg-muted text-muted-foreground ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
                                {isExpanded ? 'Expanded' : ''}
                            </span>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1 min-h-[40px]">{description}</p>
                    </div>
                    <div className={`text-4xl font-black ${gradeColor}`}>
                        {grade}
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                {/* COLLAPSED VIEW: Sparklines List */}
                {!isExpanded && (
                    <div className="space-y-4">
                        {metrics.slice(0, 3).map((m) => ( // Show top 3 in summary
                            <div key={m.metric.id} className="flex items-center justify-between group">
                                <div className="flex-1 pr-4">
                                    <div className="text-sm font-medium leading-none mb-1">{m.metric.label}</div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <span className="text-foreground font-semibold text-sm">{m.value}</span>
                                        <span className={`${m.trend === "up" ? "text-green-500" : m.trend === "down" ? "text-red-500" : "text-gray-500"}`}>
                                            {m.trend === "up" ? "↑" : m.trend === "down" ? "↓" : "→"} {m.change}
                                        </span>
                                    </div>
                                </div>
                                <Sparkline data={m.history} trend={m.trend} />
                            </div>
                        ))}
                        <div className="pt-2 text-center">
                            <span className="text-xs text-muted-foreground font-medium">Click to view detailed charts & analysis</span>
                        </div>
                    </div>
                )}

                {/* EXPANDED VIEW: Full Charts & AI */}
                {isExpanded && (
                    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">

                        {/* AI Summary Section */}
                        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-sm font-bold flex items-center gap-2 text-primary">
                                    <span className="material-symbols-outlined text-base">auto_awesome</span>
                                    AI Analysis
                                </h4>
                                {!aiSummary && !isGenerating && (
                                    <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); generateSummary(); }} className="h-7 text-xs">
                                        Generate Summary
                                    </Button>
                                )}
                            </div>

                            {isGenerating || aiSummary ? (
                                <p className="text-sm leading-relaxed text-foreground animate-pulse-custom">
                                    {aiSummary}
                                    {isGenerating && <span className="inline-block w-1.5 h-3 ml-1 bg-primary animate-pulse" />}
                                </p>
                            ) : (
                                <p className="text-xs text-muted-foreground italic">
                                    Click above to generate a data-driven narrative for this pillar.
                                </p>
                            )}
                        </div>

                        {/* Metrics Grid */}
                        <div className="space-y-6">
                            {metrics.map((m) => (
                                <div key={m.metric.id} onClick={(e) => e.stopPropagation() /* Prevent collapse when clicking chart */}>
                                    <h4 className="font-semibold mb-2 text-sm">{m.metric.label}</h4>
                                    <MetricChart
                                        title=""
                                        unit={m.metric.unit}
                                        data={m.history}
                                        dataKeys={[{ key: "value", color: "var(--primary)", label: m.metric.label }]}
                                        className="h-[200px] shadow-sm"
                                    />
                                </div>
                            ))}
                        </div>

                        <Button variant="ghost" size="sm" className="w-full mt-4" onClick={(e) => { e.stopPropagation(); toggleExpand(); }}>
                            Collapse View
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
