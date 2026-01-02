
export interface Country {
    id: string;
    name: string;
    iso3: string;
    iso2: string;
    flagUrl: string | null;
}

export interface Leader {
    id: string;
    name: string;
    countryId: string;
    office: string;
    active: boolean;
    imageUrl: string | null;
}

export interface LeaderTerm {
    id: string;
    leaderId: string;
    label: string;
    startDate: Date | string; // Supabase returns string, Prisma returns Date. Handling both.
    endDate: Date | string | null;
    sourceUrl: string | null;
}

export interface Metric {
    id: string;
    category: string;
    label: string;
    unit: string;
    sourceSystem: string;
    indicatorCode: string | null;
}

export interface Observation {
    id: string;
    countryId: string;
    metricId: string;
    year: number;
    value: number;
    sourceUrl: string | null;
    notes: string | null;
    sourceSystem: string | null;
}

// Joined types
export interface LeaderWithCountry extends Leader {
    country: Country;
    terms: LeaderTerm[];
}
