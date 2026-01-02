import Link from "next/link";
import { ApprovalTrendChart } from "@/components/approval-trend-chart";
import { SentimentChart } from "@/components/sentiment-chart";
import { getCountryById } from "@/services/mock-data";
import { notFound } from "next/navigation";

export default async function CountryPage({ params }: { params: Promise<{ countryId: string }> }) {
    const { countryId } = await params;
    // Mock service expects uppercase ID format for simplicity (since we used IND/USA/BRA/FRA)
    // But URL might be lowercase. Handling simple conversion.
    const country = await getCountryById(countryId.toUpperCase());

    if (!country) {
        return notFound();
    }

    return (
        <div className="relative flex min-h-screen w-full flex-col md:flex-row md:items-start md:justify-center md:gap-8 bg-background pb-24 md:pb-12 md:pt-8 container mx-auto">

            {/* Mobile Top Bar (Hidden on Desktop) */}
            <div className="md:hidden flex items-center p-4 pb-2 justify-between sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border w-full">
                <Link href="/" className="cursor-pointer text-foreground flex size-12 shrink-0 items-center justify-start hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <h2 className="text-foreground text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                    Country Report
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-foreground gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">share</span>
                    </button>
                </div>
            </div>

            {/* LEFT COLUMN: Profile (Sticky on Desktop) */}
            <div className="w-full md:w-1/3 md:max-w-xs md:sticky md:top-24 flex flex-col gap-6">
                {/* ProfileHeader */}
                <div className="flex p-4 flex-col gap-4 items-center md:bg-card md:rounded-2xl md:border md:border-border md:shadow-sm md:p-8">
                    <div className="flex gap-4 flex-col items-center w-full">
                        <div className="relative">
                            <div
                                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 md:h-40 md:w-40 shadow-lg ring-4 ring-card"
                                style={{
                                    backgroundImage: `url("${country.flagUrl}")`,
                                }}
                            ></div>
                            <div className="absolute bottom-0 right-0 bg-card rounded-full p-1 shadow-md">
                                <div className="bg-primary/10 rounded-full w-8 h-8 flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-sm font-bold">
                                        flag
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <h1 className="text-foreground text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-center">
                                {country.name}
                            </h1>
                            <p className="text-muted-foreground text-base font-normal leading-normal text-center mt-1">
                                {country.region}
                            </p>
                            <div className="mt-3 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                                <p className="text-primary text-sm font-bold leading-normal text-center">
                                    Score: 8.2/10
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Desktop-only Share Button */}
                    <div className="hidden md:flex w-full mt-2">
                        <button className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground h-10 rounded-lg font-medium transition-colors">
                            <span className="material-symbols-outlined text-lg">share</span>
                            Share Report
                        </button>
                    </div>
                </div>

                {/* Public Perception (Moved to Left Col for Desktop) */}
                <div className="bg-card border border-border rounded-xl p-6 hidden md:flex flex-col gap-4 shadow-sm">
                    <h3 className="font-bold text-lg">Public Sentiment</h3>
                    <SentimentChart />
                    <div className="flex flex-col gap-3 w-full">
                        {[
                            { label: 'Positive', val: '60%', color: 'bg-primary', width: '60%' },
                            { label: 'Neutral', val: '30%', color: 'bg-slate-400', width: '30%' },
                            { label: 'Negative', val: '10%', color: 'bg-red-500', width: '10%' },
                        ].map(item => (
                            <div key={item.label}>
                                <div className="flex items-center justify-between w-full mb-1">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                                        <span className="text-foreground text-sm font-medium">{item.label}</span>
                                    </div>
                                    <span className="text-muted-foreground text-sm font-bold">{item.val}</span>
                                </div>
                                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                                    <div className={`h-full ${item.color}`} style={{ width: item.width }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: Content */}
            <div className="flex-1 w-full max-w-3xl flex flex-col gap-6">

                {/* SegmentedButtons (Timeframe) */}
                <div className="flex px-4 py-3 sticky top-[64px] z-40 bg-background md:static md:bg-transparent md:p-0">
                    <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-card border border-border p-1 md:w-auto md:flex-none">
                        {["1M", "6M", "1Y", "All"].map((label, idx) => (
                            <label
                                key={label}
                                className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-[4px] px-4 transition-all ${idx === 2
                                        ? "bg-primary text-white shadow-sm"
                                        : "text-muted-foreground hover:bg-muted"
                                    }`}
                            >
                                <span className="truncate text-sm font-medium">{label}</span>
                                <input
                                    className="invisible w-0 absolute"
                                    name="timeframe"
                                    type="radio"
                                    value={label}
                                    defaultChecked={idx === 2}
                                />
                            </label>
                        ))}
                    </div>
                </div>

                {/* Approval Trend */}
                <div className="flex flex-col px-4 md:px-0">
                    <h2 className="text-foreground tracking-tight text-[22px] font-bold leading-tight text-left pb-2 hidden md:block">
                        Score History
                    </h2>
                    <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
                        <div className="flex flex-col gap-1 mb-4">
                            <div className="flex justify-between items-end">
                                <p className="text-muted-foreground text-sm font-medium">
                                    Current Score
                                </p>
                                <div className="flex gap-1 items-center bg-green-500/10 px-2 py-0.5 rounded text-green-600">
                                    <span className="material-symbols-outlined text-[16px]">
                                        trending_up
                                    </span>
                                    <p className="text-sm font-bold">+1.2</p>
                                </div>
                            </div>
                            <p className="text-foreground tracking-tight text-[32px] font-bold leading-tight">
                                8.2
                            </p>
                        </div>
                        <div className="w-full aspect-[2/1] md:aspect-[3/1] relative">
                            <ApprovalTrendChart />
                        </div>
                    </div>
                </div>

                {/* KPI Grid */}
                <div className="flex flex-col px-4 md:px-0">
                    <h2 className="text-foreground tracking-tight text-[22px] font-bold leading-tight text-left pb-3 pt-4">
                        Key Performance Indicators
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {/* Economy */}
                        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col justify-between h-32 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-primary">
                                    <span className="material-symbols-outlined text-[20px]">
                                        attach_money
                                    </span>
                                </div>
                                <span className="material-symbols-outlined text-muted-foreground group-hover:text-primary transition-colors text-[18px]">
                                    arrow_forward
                                </span>
                            </div>
                            <div>
                                <p className="text-muted-foreground text-xs font-medium mb-1">
                                    GDP Growth
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-foreground text-xl font-bold">2.4%</span>
                                    <span className="text-green-600 text-xs font-bold flex items-center">
                                        <span className="material-symbols-outlined text-[14px]">
                                            arrow_upward
                                        </span>{" "}
                                        0.2%
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Healthcare */}
                        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col justify-between h-32 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-500">
                                    <span className="material-symbols-outlined text-[20px]">
                                        healing
                                    </span>
                                </div>
                                <span className="material-symbols-outlined text-muted-foreground group-hover:text-primary transition-colors text-[18px]">
                                    arrow_forward
                                </span>
                            </div>
                            <div>
                                <p className="text-muted-foreground text-xs font-medium mb-1">
                                    Healthcare Access
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-foreground text-xl font-bold">8.5</span>
                                    <span className="text-green-500 text-xs font-bold flex items-center">
                                        <span className="material-symbols-outlined text-[14px]">
                                            arrow_upward
                                        </span>{" "}
                                        0.1
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Public Perception (Mobile Only) */}
                <div className="md:hidden">
                    <h2 className="text-foreground tracking-tight text-[22px] font-bold leading-tight px-4 text-left pb-3 pt-4">
                        Public Perception
                    </h2>
                    <div className="flex flex-col gap-6 px-4 pb-4 items-center">
                        <SentimentChart />
                        <div className="flex flex-col gap-3 w-full">
                            {[
                                { label: 'Positive', val: '60%', color: 'bg-primary', width: '60%' },
                                { label: 'Neutral', val: '30%', color: 'bg-slate-400', width: '30%' },
                                { label: 'Negative', val: '10%', color: 'bg-red-500', width: '10%' },
                            ].map(item => (
                                <div key={item.label}>
                                    <div className="flex items-center justify-between w-full mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                                            <span className="text-foreground text-sm font-medium">{item.label}</span>
                                        </div>
                                        <span className="text-muted-foreground text-sm font-bold">{item.val}</span>
                                    </div>
                                    <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color}`} style={{ width: item.width }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
