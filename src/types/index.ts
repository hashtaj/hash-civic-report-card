export interface Country {
    id: string; // "IND"
    name: string; // "India"
    iso3: string; // "IND"
    iso2: string; // "IN"
    region?: string; // Optional, not in MVP CSV
    flagUrl?: string; // Optional, might need to derive or fetch
}

export interface Leader {
    id: string; // "modi"
    name: string; // "Narendra Modi"
    countryId: string; // "IND"
    office: string; // "Prime Minister"
    party?: string;
    imageUrl?: string;
    active?: boolean;
}

export interface LeaderTerm {
    id: string; // "modi_2014"
    leaderId: string; // "modi"
    label: string; // "2014-2019"
    startDate: string; // "2014-05-26"
    endDate: string | null; // null for present
    sourceUrl?: string;
}

export type MetricCategory = "prosperity_stability" | "Economy" | "Health" | "Democracy" | "Environment";

export interface Metric {
    id: string; // "population_total"
    category: MetricCategory; // "prosperity_stability" (mapped from pillar)
    label: string; // "Population, total"
    unit: string;
    sourceSystem?: string;
    indicatorCode?: string;
    trend?: "up" | "down" | "neutral";
}

export interface Observation {
    countryId: string;
    metricId: string;
    year: number;
    value: number;
    sourceSystem?: string;
    sourceUrl?: string;
    notes?: string;
}

export interface LeaderWithCountry extends Leader {
    country: Country;
    terms: LeaderTerm[];
}
