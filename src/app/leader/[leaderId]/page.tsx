
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLeaderById, getLeaderReportCard } from "@/services/data-service";
import { PillarCard } from "@/components/pillar-card";
import { MetricChart } from "@/components/metric-chart";
import { ApprovalTrendChart } from "@/components/approval-trend-chart";
import { SentimentChart } from "@/components/sentiment-chart";
import { cn } from "@/lib/utils";

export default async function LeaderPage({ params }: { params: Promise<{ leaderId: string }> }) {
    const { leaderId } = await params;
    const leader = await getLeaderById(leaderId);
    const reportCard = await getLeaderReportCard(leaderId);

    if (!leader || !reportCard) {
        notFound();
    }

    // Determine Grade Color
    const gradeColor =
        reportCard.overallGrade === "A" ? "text-green-600 bg-green-500/10 border-green-500/20" :
            reportCard.overallGrade === "B" ? "text-yellow-600 bg-yellow-500/10 border-yellow-500/20" :
                reportCard.overallGrade === "C" ? "text-orange-600 bg-orange-500/10 border-orange-500/20" :
                    "text-red-600 bg-red-500/10 border-red-500/20";

    return (
        <div className="container mx-auto pb-24 min-h-screen bg-background text-foreground">

            {/* 1. Header: Leader Summary */}
            <header className="flex flex-col md:flex-row items-center md:items-start gap-8 py-8 md:py-12 border-b border-border">
                {/* Profile Image & Flag */}
                <div className="relative shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-card shadow-xl">
                        <img
                            src={leader.imageUrl || "/assets/placeholder-leader.png"}
                            alt={leader.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full overflow-hidden border-4 border-background shadow-md bg-white">
                        <img
                            src={leader.country.flagUrl || "/assets/placeholder-flag.png"}
                            alt={leader.country.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Text Info */}
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-2">
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight">{leader.name}</h1>
                        <p className="text-muted-foreground text-lg">{leader.office} of {leader.country.name}</p>
                        <p className="text-sm text-muted-foreground mt-1 font-medium">
                            Term: {leader.terms.map(t => new Date(t.startDate).getFullYear()).join(", ")} - Present
                        </p>
                    </div>

                    {/* Summary Statement */}
                    <p className="text-lg md:text-xl font-medium mt-4 max-w-2xl leading-relaxed">
                        &quot;{reportCard.summary}&quot;
                    </p>
                </div>

                {/* Overall Grade */}
                <div className={cn("flex flex-col items-center justify-center p-6 rounded-2xl border-2 min-w-[140px]", gradeColor)}>
                    <span className="text-sm font-bold uppercase tracking-wider opacity-80">Overall Grade</span>
                    <span className="text-6xl font-black leading-none tracking-tighter mt-1">{reportCard.overallGrade}</span>
                </div>
            </header>

            {/* 2. Key Economic Indicators (Core Graphs) */}
            <section className="py-8 border-b border-border">
                <div className="mb-6 px-4 md:px-0">
                    <h2 className="text-2xl font-bold tracking-tight">Key Economic Indicators</h2>
                    <p className="text-muted-foreground">Core metrics tracking the nation&apos;s financial health.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
                    {/* Helper to find specific metric data */}
                    {[
                        { label: 'GDP per capita', key: 'GDP per capita' },
                        { label: 'Inflation', key: 'Inflation' },
                        { label: 'Unemployment', key: 'Unemployment' }
                    ].map(indicator => {
                        const allMetrics = reportCard.pillars.flatMap(p => p.metrics);
                        const metric = allMetrics.find(m => m.metric.label.includes(indicator.key));

                        if (!metric) return null;

                        return (
                            <div key={indicator.key} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                                <h3 className="font-bold text-sm text-foreground mb-1">{metric.metric.label}</h3>
                                <div className="flex items-end gap-2 mb-4">
                                    <span className="text-2xl font-black">{metric.value}</span>
                                    <span className={`text-sm font-bold mb-1 ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'}`}>
                                        {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                                    </span>
                                </div>
                                <div className="h-[150px]">
                                    <MetricChart
                                        title=""
                                        unit={metric.metric.unit}
                                        data={metric.history}
                                        dataKeys={[{ key: "value", color: "var(--primary)", label: metric.metric.label }]}
                                        className="h-full border-0 shadow-none p-0"
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* 3. Pillar Overview Grid */}
            <section className="py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold tracking-tight">Report Card Breakdown</h2>
                    <button className="text-sm font-medium text-primary hover:underline">How is this calculated?</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reportCard.pillars.map((pillar) => (
                        <PillarCard
                            key={pillar.id}
                            title={pillar.title}
                            description={pillar.description}
                            score={pillar.score}
                            grade={pillar.grade}
                            metrics={pillar.metrics}
                            className="bg-card shadow-sm"
                        />
                    ))}
                </div>
            </section>

            {/* 4. Public Sentiment & Approval (Context) */}
            <section className="py-12 border-t border-border mt-8 opacity-90">
                <div className="mb-8">
                    <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                        <span className="material-symbols-outlined text-muted-foreground">public</span>
                        Public Sentiment context
                    </h2>
                    <p className="text-muted-foreground">Approval ratings are context, not outcomes. They reflect popularity, not necessarily performance.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Approval Chart */}
                    <div className="bg-card/50 border border-border rounded-xl p-6">
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">Approval Trend</h3>
                        <div className="h-[200px]">
                            <ApprovalTrendChart />
                        </div>
                    </div>

                    {/* Sentiment Breakdown */}
                    <div className="bg-card/50 border border-border rounded-xl p-6">
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">Current Sentiment</h3>
                        <SentimentChart />
                        <div className="mt-4 flex flex-col gap-2">
                            {/* Mock Stat bars for sentiment */}
                            <div className="flex items-center text-sm">
                                <span className="w-16 font-semibold">Positive</span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden mx-2">
                                    <div className="h-full bg-green-500 w-[60%]"></div>
                                </div>
                                <span className="text-muted-foreground">60%</span>
                            </div>
                            <div className="flex items-center text-sm">
                                <span className="w-16 font-semibold">Negative</span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden mx-2">
                                    <div className="h-full bg-red-500 w-[25%]"></div>
                                </div>
                                <span className="text-muted-foreground">25%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
