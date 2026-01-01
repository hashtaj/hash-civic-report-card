"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, } from "recharts"

const data = [
    { name: "Positive", value: 60, color: "#137fec" },
    { name: "Neutral", value: 30, color: "#94a3b8" },
    { name: "Negative", value: 10, color: "#ef4444" },
]

export function SentimentChart() {
    return (
        <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Sentiment
                </span>
                <span className="text-2xl font-bold text-foreground">Positive</span>
            </div>
        </div>
    )
}
