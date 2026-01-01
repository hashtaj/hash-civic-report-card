"use client"

import { Area, AreaChart, ResponsiveContainer, XAxis, Tooltip } from "recharts"

const data = [
    { month: "Jan", value: 45 },
    { month: "Feb", value: 52 },
    { month: "Mar", value: 48 },
    { month: "Apr", value: 61 },
    { month: "May", value: 55 },
    { month: "Jun", value: 67 },
    { month: "Jul", value: 72 },
    { month: "Aug", value: 69 },
    { month: "Sep", value: 75 },
    { month: "Oct", value: 78 },
    { month: "Nov", value: 80 },
    { month: "Dec", value: 78 },
]

export function ApprovalTrendChart() {
    return (
        <div className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#137fec" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#137fec" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#637588' }}
                        interval={2}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1c252e', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#137fec"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
