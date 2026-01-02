
import data from '@/data/mvp-data.json';
import { Country, Leader, LeaderTerm, LeaderWithCountry, Metric, Observation } from '@/types';

// Load data into memory
const COUNTRIES: Country[] = data.countries;
const LEADERS: Leader[] = data.leaders;
const TERMS: LeaderTerm[] = data.terms;
const METRICS: Metric[] = data.metrics as Metric[]; // Cast needed for category enum
const OBSERVATIONS: Observation[] = data.observations;

// Helper to simulate network latency if desired (optional)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Leaders ---

export async function getTrendingLeaders(): Promise<LeaderWithCountry[]> {
    // For MVP, just return all leaders
    // In future, sort by some "trending" metric
    return Promise.all(LEADERS.map(l => getLeaderById(l.id) as Promise<LeaderWithCountry>));
}

export async function getLeaderById(id: string): Promise<LeaderWithCountry | null> {
    const leader = LEADERS.find(l => l.id === id);
    if (!leader) return null;

    const country = COUNTRIES.find(c => c.id === leader.countryId);
    if (!country) throw new Error(`Leader ${id} has invalid countryId ${leader.countryId}`);

    const terms = TERMS.filter(t => t.leaderId === id);

    return {
        ...leader,
        country,
        terms
    };
}

// --- Countries ---

export async function getTrendingCountries(): Promise<Country[]> {
    return COUNTRIES; // Return all for now
}

export async function getCountryById(id: string): Promise<Country | null> {
    return COUNTRIES.find(c => c.id === id || c.iso3 === id || c.iso2 === id) || null;
}

// --- Metrics & Observations ---

export async function getMetrics(): Promise<Metric[]> {
    return METRICS;
}

/**
 * Get observations for a specific leader, filtered by their term dates.
 * If the leader is current, fetches up to the latest data.
 */
export async function getLeaderPerformance(leaderId: string): Promise<{ metric: Metric, data: Observation[] }[]> {
    const leader = await getLeaderById(leaderId);
    if (!leader) return [];

    // Get all observations for this leader's country
    const countryObs = OBSERVATIONS.filter(o => o.countryId === leader.countryId);

    // Filter observations that fall within ANY of the leader's terms
    // Logic: Keep observation if year is within [start_year, end_year] of any term
    const leaderObs = countryObs.filter(obs => {
        return leader.terms.some(term => {
            const startYear = new Date(term.startDate).getFullYear();
            const endYear = term.endDate ? new Date(term.endDate).getFullYear() : new Date().getFullYear();
            return obs.year >= startYear && obs.year <= endYear;
        });
    });

    // Group by Metric
    const result: { metric: Metric, data: Observation[] }[] = [];

    METRICS.forEach(metric => {
        const metricObs = leaderObs.filter(o => o.metricId === metric.id).sort((a, b) => a.year - b.year);
        if (metricObs.length > 0) {
            result.push({ metric, data: metricObs });
        }
    });

    return result;
}

/**
 * Get observations for a country (unfiltered history)
 */
export async function getCountryPerformance(countryId: string): Promise<{ metric: Metric, data: Observation[] }[]> {
    // Normalize ID
    const cId = COUNTRIES.find(c => c.id === countryId || c.iso3 === countryId || c.iso2 === countryId)?.id;
    if (!cId) return [];

    const countryObs = OBSERVATIONS.filter(o => o.countryId === cId);

    const result: { metric: Metric, data: Observation[] }[] = [];
    METRICS.forEach(metric => {
        const metricObs = countryObs.filter(o => o.metricId === metric.id).sort((a, b) => a.year - b.year);
        if (metricObs.length > 0) {
            result.push({ metric, data: metricObs });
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
    const leaderOptions: EntityOption[] = LEADERS.map(l => ({
        id: l.id,
        name: l.name,
        type: 'leader',
        imageUrl: l.imageUrl,
        label: `${l.name} (Leader)`
    }));

    const countryOptions: EntityOption[] = COUNTRIES.map(c => ({
        id: c.id,
        name: c.name,
        type: 'country',
        imageUrl: c.flagUrl, // Use flag as image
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
