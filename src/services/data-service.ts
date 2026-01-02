
import { supabase } from '@/lib/supabase';
import { Country, Leader, LeaderTerm, LeaderWithCountry, Metric, Observation } from '@/types';

// Helper to simulate network latency if desired (optional)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Leaders ---

export async function getTrendingLeaders(): Promise<LeaderWithCountry[]> {
    // For MVP, just return all 
    const { data: leaders, error } = await supabase
        .from('Leader')
        .select(`
            *,
            country:Country(*),
            terms:LeaderTerm(*)
        `);

    if (error) {
        console.error('Error fetching leaders:', error);
        return [];
    }

    return leaders as unknown as LeaderWithCountry[];
}

export async function getLeaderById(id: string): Promise<LeaderWithCountry | null> {
    const { data: leader, error } = await supabase
        .from('Leader')
        .select(`
            *,
            country:Country(*),
            terms:LeaderTerm(*)
        `)
        .eq('id', id)
        .single();

    if (error || !leader) return null;

    // Supabase returns 'country' as an object or array depending on relation, 
    // but our select syntax usually returns implicit join. 
    // We cast to unknown first to avoid strict type mismatch during rapid dev.
    return leader as unknown as LeaderWithCountry;
}

// --- Countries ---

export async function getTrendingCountries(): Promise<Country[]> {
    const { data, error } = await supabase.from('Country').select('*');
    if (error) return [];
    return data as Country[];
}

export async function getCountryById(id: string): Promise<Country | null> {
    // Case-insensitive check via code if we can't do ILIKE on ID easily without knowing which column
    // But usually ID is exact. Let's try direct fetch first, fallback to all scan for case insensitive

    // Try exact match first
    let { data: country, error } = await supabase
        .from('Country')
        .select('*')
        .eq('id', id)
        .single();

    if (country) return country as Country;

    // Fallback: Scan all for case-insensitive (small dataset)
    const { data: allCountries } = await supabase.from('Country').select('*');
    if (!allCountries) return null;

    const normalizedId = id.toLowerCase();
    return allCountries.find((c: any) =>
        c.id.toLowerCase() === normalizedId ||
        c.iso3.toLowerCase() === normalizedId ||
        c.iso2.toLowerCase() === normalizedId
    ) as Country || null;
}

// --- Metrics & Observations ---

export async function getMetrics(): Promise<Metric[]> {
    const { data, error } = await supabase.from('Metric').select('*');
    if (error) return [];
    return data as Metric[];
}

/**
 * Get observations for a specific leader, filtered by their term dates.
 * If the leader is current, fetches up to the latest data.
 */
export async function getLeaderPerformance(leaderId: string): Promise<{ metric: Metric, data: Observation[] }[]> {
    const leader = await getLeaderById(leaderId);
    if (!leader) return [];

    // Get all observations for this leader's country
    const { data: countryObs, error } = await supabase
        .from('Observation')
        .select(`*, metric:Metric(*)`)
        .eq('countryId', leader.countryId);

    if (error || !countryObs) return [];

    // Filter observations that fall within ANY of the leader's terms
    const leaderObs = countryObs.filter((obs: any) => {
        return leader.terms.some(term => {
            const startYear = new Date(term.startDate).getFullYear();
            const endYear = term.endDate ? new Date(term.endDate).getFullYear() : new Date().getFullYear();
            return obs.year >= startYear && obs.year <= endYear;
        });
    });

    return groupObservationsByMetric(leaderObs, await getMetrics());
}

/**
 * Get observations for a country (unfiltered history)
 */
export async function getCountryPerformance(countryId: string): Promise<{ metric: Metric, data: Observation[] }[]> {
    const country = await getCountryById(countryId);
    if (!country) return [];

    const { data: countryObs, error } = await supabase
        .from('Observation')
        .select(`*, metric:Metric(*)`)
        .eq('countryId', country.id);

    if (error || !countryObs) return [];

    return groupObservationsByMetric(countryObs, await getMetrics());
}

// Helper to group flat observations into the nested structure
function groupObservationsByMetric(observations: any[], allMetrics: Metric[]): { metric: Metric, data: Observation[] }[] {
    const result: { metric: Metric, data: Observation[] }[] = [];

    // Group by Metric ID
    const grouped = observations.reduce((acc, obs) => {
        const mId = obs.metricId;
        if (!acc[mId]) acc[mId] = [];
        acc[mId].push(obs);
        return acc;
    }, {} as Record<string, Observation[]>);

    // Map to result format
    Object.keys(grouped).forEach(metricId => {
        const metric = allMetrics.find(m => m.id === metricId);
        if (metric) {
            result.push({
                metric,
                data: grouped[metricId].sort((a: Observation, b: Observation) => a.year - b.year)
            });
        }
    });

    return result;
}

// --- Unified Entity & Comparison Logic ---

export type EntityType = 'leader' | 'country';

export interface EntityOption {
    id: string;
    name: string;
    type: EntityType;
    imageUrl?: string;
    label: string;
}

export async function getAllEntities(): Promise<EntityOption[]> {
    const { data: leaders } = await supabase.from('Leader').select('id, name, imageUrl');
    const { data: countries } = await supabase.from('Country').select('id, name, flagUrl');

    const leaderOptions: EntityOption[] = (leaders || []).map((l: any) => ({
        id: l.id,
        name: l.name,
        type: 'leader',
        imageUrl: l.imageUrl || undefined,
        label: `${l.name} (Leader)`
    }));

    const countryOptions: EntityOption[] = (countries || []).map((c: any) => ({
        id: c.id,
        name: c.name,
        type: 'country',
        imageUrl: c.flagUrl || undefined,
        label: `${c.name} (Country)`
    }));

    return [...leaderOptions, ...countryOptions].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getEntityPerformance(id: string, type: EntityType): Promise<{ metric: Metric, data: Observation[] }[]> {
    if (type === 'leader') {
        return getLeaderPerformance(id);
    } else {
        return getCountryPerformance(id);
    }
}

// --- Pillars & Grading Logic ---

export type PillarId = 'prosperity' | 'people' | 'rights';

export const PILLARS: { id: PillarId; label: string; description: string; metricCategories: string[] }[] = [
    {
        id: 'prosperity',
        label: 'Prosperity & Stability',
        description: 'Economic strength and financial stability.',
        metricCategories: ['prosperity_stability']
    },
    {
        id: 'people',
        label: "People's Outcomes",
        description: 'Health, education, and standard of living.',
        metricCategories: ['peoples_outcomes']
    },
    {
        id: 'rights',
        label: 'Rules & Rights',
        description: 'Personal freedoms and rule of law.',
        metricCategories: ['rules_rights_equal']
    }
];

export interface MetricSummary {
    metric: Metric;
    value: string;
    trend: "up" | "down" | "neutral";
    change: string;
    history: { year: number; value: number }[];
}

export interface PillarReport {
    id: PillarId;
    title: string;
    description: string;
    score: number;
    grade: string;
    metrics: MetricSummary[];
}

export interface LeaderReportCard {
    overallGrade: string;
    summary: string;
    pillars: PillarReport[];
}

/**
 * Heuristic to calculate a grade (A, B, C, D, F) from a 0-100 score.
 */
function getGrade(score: number): string {
    if (score >= 80) return 'A';
    if (score >= 60) return 'B';
    if (score >= 40) return 'C';
    if (score >= 20) return 'D';
    return 'F';
}

/**
 * Generates the full report card data for a leader.
 * This aggregates performance across all relevant metrics.
 */
export async function getLeaderReportCard(leaderId: string): Promise<LeaderReportCard | null> {
    const performance = await getLeaderPerformance(leaderId);
    if (!performance || performance.length === 0) return null;

    const pillarReports: PillarReport[] = PILLARS.map(pillar => {
        // 1. Find metrics for this pillar
        const pillarMetrics = performance.filter(p =>
            pillar.metricCategories.includes(p.metric.category)
        );

        // 2. Generate summaries for each metric
        const metricSummaries: MetricSummary[] = pillarMetrics.map(pm => {
            const data = pm.data;
            if (data.length === 0) return null;

            const start = data[0].value;
            const end = data[data.length - 1].value;
            const diff = end - start;
            const percentChange = start !== 0 ? (diff / start) * 100 : 0;

            // Allow formatting based on unit
            const format = (v: number) => {
                if (v >= 1e9) return (v / 1e9).toFixed(1) + 'B';
                if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
                if (pm.metric.unit === '%') return v.toFixed(1) + '%';
                return v.toLocaleString();
            };

            return {
                metric: pm.metric,
                value: format(end),
                trend: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral',
                change: (diff > 0 ? '+' : '') + percentChange.toFixed(1) + '%',
                history: data.map(d => ({ year: d.year, value: d.value }))
            };
        }).filter(m => m !== null) as MetricSummary[];

        // 3. Calculate Pillar Score (Mock Logic: Average of positive trends)
        // In a real app, this would be weighted and normalized.
        let positiveCount = 0;
        metricSummaries.forEach(m => {
            if (m.trend === 'up') positiveCount++;
            // Penalize negative trends for certain metrics like Unemployment/Inflation? 
            // For MVP, assuming "up" is good for most, but we need to handle inverted metrics.
            // Let's assume GDP up = good, Unemployment up = bad.
            // HACK: For MVP, manually check inverted metrics
            const isInverted = ['Unemployment', 'Inflation', 'Debt'].some(k => m.metric.label.includes(k));
            if (isInverted && m.trend === 'down') positiveCount++; // Good!
            if (isInverted && m.trend === 'up') positiveCount--; // Bad!
        });

        // Normalize score 0-100 based on 'ratio' of good indicators
        const total = metricSummaries.length;
        const ratio = total > 0 ? Math.max(0, positiveCount) / total : 0.5;
        // Map 0-1 ratio to 50-100 range loosely for MVP vibes, ensuring nobody strictly fails unless everything is terrible
        const score = Math.round(50 + (ratio * 50));

        return {
            id: pillar.id,
            title: pillar.label,
            description: pillar.description,
            score,
            grade: getGrade(score),
            metrics: metricSummaries // Return all metrics, UI handles slicing if needed
        };
    });

    // Calculate Overall Grade
    const avgScore = pillarReports.reduce((acc, p) => acc + p.score, 0) / pillarReports.length;

    // Generate Summary Text based on pillars
    const bestPillar = [...pillarReports].sort((a, b) => b.score - a.score)[0];
    const worstPillar = [...pillarReports].sort((a, b) => a.score - b.score)[0];
    const summary = `Strong performance in ${bestPillar.title}, but struggling with ${worstPillar.title}.`;

    return {
        overallGrade: getGrade(avgScore),
        summary,
        pillars: pillarReports
    };
}

/**
 * Generates the full report card data for a country (Historical view).
 */
export async function getCountryReportCard(countryId: string): Promise<LeaderReportCard | null> {
    const performance = await getCountryPerformance(countryId);
    if (!performance || performance.length === 0) return null;

    const pillarReports: PillarReport[] = PILLARS.map(pillar => {
        const pillarMetrics = performance.filter(p =>
            pillar.metricCategories.includes(p.metric.category)
        );

        const metricSummaries: MetricSummary[] = pillarMetrics.map(pm => {
            const data = pm.data;
            if (data.length === 0) return null;
            const start = data[0].value;
            const end = data[data.length - 1].value;
            const diff = end - start;
            const percentChange = start !== 0 ? (diff / start) * 100 : 0;
            const format = (v: number) => {
                if (v >= 1e9) return (v / 1e9).toFixed(1) + 'B';
                if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
                if (pm.metric.unit === '%') return v.toFixed(1) + '%';
                return v.toLocaleString();
            };
            return {
                metric: pm.metric,
                value: format(end),
                trend: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral',
                change: (diff > 0 ? '+' : '') + percentChange.toFixed(1) + '%',
                history: data.map(d => ({ value: d.value }))
            };
        }).filter(m => m !== null) as MetricSummary[];

        let positiveCount = 0;
        metricSummaries.forEach(m => {
            if (m.trend === 'up') positiveCount++;
            const isInverted = ['Unemployment', 'Inflation', 'Debt'].some(k => m.metric.label.includes(k));
            if (isInverted && m.trend === 'down') positiveCount++;
            if (isInverted && m.trend === 'up') positiveCount--;
        });

        const total = metricSummaries.length;
        const ratio = total > 0 ? Math.max(0, positiveCount) / total : 0.5;
        const score = Math.round(50 + (ratio * 50));

        return {
            id: pillar.id,
            title: pillar.label,
            description: pillar.description,
            score,
            grade: getGrade(score),
            metrics: metricSummaries
        };
    });

    const avgScore = pillarReports.reduce((acc, p) => acc + p.score, 0) / pillarReports.length;
    const bestPillar = [...pillarReports].sort((a, b) => b.score - a.score)[0];
    const worstPillar = [...pillarReports].sort((a, b) => a.score - b.score)[0];
    const summary = `Historically strong in ${bestPillar.title}, but struggling with ${worstPillar.title}.`;

    return {
        overallGrade: getGrade(avgScore),
        summary,
        pillars: pillarReports
    };
}
