"use client";

import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricChartProps {
    title: string;
    data: any[];
    dataKeys: { key: string; color: string; label?: string }[];
    unit?: string;
    className?: string;
}

export function MetricChart({
    title,
    data,
    dataKeys,
    unit = "",
    className,
}: MetricChartProps) {
    // Simple formatter for large numbers (e.g. 1.4B, 20T)
    const formatValue = (value: number) => {
        if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
        if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
        if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
        return value.toLocaleString();
    };

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle className="text-base font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="pl-0">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                            <XAxis
                                dataKey="year"
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(val) => formatValue(val)}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "var(--card)",
                                    borderColor: "var(--border)",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                }}
                                itemStyle={{ color: "var(--foreground)" }}
                                formatter={(value: any) => [
                                    `${unit}${formatValue(Number(value || 0))}`,
                                    ""
                                ]}
                                labelStyle={{ color: "var(--muted-foreground)" }}
                            />
                            <Legend
                                verticalAlign="top"
                                height={36}
                                formatter={(value) => <span className="text-foreground text-sm font-medium ml-1">{value}</span>}
                            />
                            {dataKeys.map((k) => (
                                <Line
                                    key={k.key}
                                    type="monotone"
                                    dataKey={k.key}
                                    name={k.label || k.key}
                                    stroke={k.color}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
