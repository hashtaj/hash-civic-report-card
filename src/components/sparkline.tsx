"use client"

import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts"

interface SparklineProps {
    data: { value: number }[]
    color?: string
    trend?: "up" | "down" | "neutral"
    className?: string
}

export function Sparkline({ data, color, trend, className }: SparklineProps) {
    // Determine color based on trend if not provided
    const strokeColor = color || (trend === "up" ? "#22c55e" : trend === "down" ? "#ef4444" : "#94a3b8")

    // Calculate min/max for domain to make the line fill the height better
    const values = data.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.1;

    return (
        <div className={`h-[40px] w-[80px] ${className}`}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <YAxis domain={[min - padding, max + padding]} hide />
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke={strokeColor}
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
