export interface Country {
    id: string; // ISO3 e.g. "USA"
    name: string;
    region: string;
    flagUrl: string;
}

export interface Leader {
    id: string; // "modi"
    countryId: string;
    name: string;
    role: string; // "Prime Minister"
    party?: string;
    imageUrl: string;
    currentApproval: number; // 0-100
    active: boolean;
}

export type MetricCategory = "Economy" | "Health" | "Democracy" | "Environment";

export interface Metric {
    id: string; // "gdp_growth"
    category: MetricCategory;
    label: string;
    unit: string;
    trend?: "up" | "down" | "neutral";
}

export interface Observation {
    entityId: string; // LeaderID or CountryID
    metricId: string;
    date: string; // "2024-01-01"
    value: number;
    change?: number; // delta from previous
}

export interface LeaderWithCountry extends Leader {
    country: Country;
}
