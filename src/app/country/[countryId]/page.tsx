
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryById, getCountryReportCard } from "@/services/data-service";
import { PillarCard } from "@/components/pillar-card";
import { MetricChart } from "@/components/metric-chart";
import { cn } from "@/lib/utils";

export default async function CountryPage({ params }: { params: Promise<{ countryId: string }> }) {
    const { countryId } = await params;
    const country = await getCountryById(countryId);
    const reportCard = await getCountryReportCard(countryId);

    if (!country || !reportCard) {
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

            {/* 1. Header: Country Summary */}
            <header className="flex flex-col md:flex-row items-center md:items-start gap-8 py-8 md:py-12 border-b border-border">
                {/* Flag */}
                <div className="relative shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-card shadow-xl">
                        <img
                            src={country.flagUrl || "/assets/placeholder-flag.png"}
                            alt={country.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Text Info */}
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-2">
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight">{country.name}</h1>
                        <p className="text-muted-foreground text-lg">National Report Card</p>
                    </div>

                    {/* Summary Statement */}
                    <p className="text-lg md:text-xl font-medium mt-4 max-w-2xl leading-relaxed">
                        &quot;{reportCard.summary}&quot;
                    </p>
                </div>

                {/* Overall Grade */}
                <div className={cn("flex flex-col items-center justify-center p-6 rounded-2xl border-2 min-w-[140px]", gradeColor)}>
                    <span className="text-sm font-bold uppercase tracking-wider opacity-80">Historical Grade</span>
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
                    <h2 className="text-2xl font-bold tracking-tight">Performance Breakdown</h2>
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
        </div>
    );
}
