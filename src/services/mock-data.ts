import { Country, Leader, LeaderWithCountry, Metric, Observation } from "@/types";

// --- MOCK DATA STORE ---

const COUNTRIES: Country[] = [
    {
        id: "USA",
        name: "United States",
        region: "North America",
        flagUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuABu0nbJXkV1sKFLK5UuV530OUWVB7yVjRn6hRy9aplMVQzCdPLEuPorzSEpHfMzI8F7P5con_LgUMwkyAwGF-ei4YRRJr-DrznV2pMjPsQPLrzDJi-gFx5ItH0e_KhxhirBgS4Pt0I5oFcCQYRDE8Jl7lwQ2vqwGrRhTyWn9FlkXAX0ifZxqaJW44b1dRedQbtJ2toWxpRjfR0CEYf_j9jVw89rXChQ-6yCl6yOZeN1aQEsjCyt3vJ8nZghsy0-WuenH2xrtsWFHjv",
    },
    {
        id: "IND",
        name: "India",
        region: "Asia",
        flagUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcAVUX3AqNSCLlltz0mrZG1fzp-PsreBCZd01neQByiUlg2qWeu73ULHDnOuKT8eIyX6Z1M-M07-h5VzR2eqCy6LNIp1Ecp4PBwBbbZVvD0ck9yJMP63voLculCzF7VNuayloiXDeQiZujNMIn483-ptUQ0aCBuasDM_gKW-0KT3aFqRJGLl_-hiZrQpCmIxQ-r7P2nos8P6RtwPZmfJ2tImWI_OzP9PFv9841O2WXOJ59IVkrjHTlBkkFRznTd_RKBs4KF-CetrbN",
    },
    {
        id: "FRA",
        name: "France",
        region: "Europe",
        flagUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM186tozrHsR3hvrFnFCAT3IMbjLro4p2qjfHLWpqEOOan56F3nnA1no79uq_3i73JTreVdt8lcbED6dEwBaFYAvGVqd3rGyy_ia-JA1D73wi1q4eH-OsVmS76TqE49DZLTfux4Uj3G2j0Sf_O8ubqPzFI9FpHop6viKrkJKbhmk6hRYiQkBWLB-s6q1Zx3PiNRCRp-UI-JoxDUsibsOVNm2cmA83NXN1s6xpe9to-b0baXufQwYm12BfMoFY8yDZB8sox7mQeuXpx",
    },
    {
        id: "BRA",
        name: "Brazil",
        region: "South America",
        flagUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFhtNXRetdnvAFGeUTrutsqenjXHX7cxdXDGmC8Si6ZWU7XHjhiXkFNs7BbdkzDcF78RwFpTqVOopABMMDgTTUjAAPGPZoBQmXVR9wXBijsVqvSHJ-XO2T-lWl7sKENs9pFDKsJDiUqs-e4EbbcSlQt54jI4cAupXAKxdXVDjncK6I-GFZOA1GmKmBI9rE18T_WynozbA3PJwbJzfZyLdoG7lMWmWsnV4PRVprN4IGmS3Ah1tptGhuy0AwPVDCwtVkB4o3eaNeJPQP",
    }
];

const LEADERS: Leader[] = [
    {
        id: "modi",
        countryId: "IND",
        name: "Narendra Modi",
        role: "Prime Minister",
        party: "BJP",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCn52LZ3xvOH5M59KrTy2fDn5Nwq9Ge2XRLtk3mZ2jTFMM0NSOQc1wJIqS0OZWQs0uY_40xDeNdN0QQzmaQXeDVMEm2o4FdGBuPIY7yw4FT3C3dTnzBIK-y2pWqV9sNZ_46kWeeLTIjw_W-q2j164r7F9MJkYTRYmLtt8WjirFa0kcKqunjH-x2cR7vAUSvoQxVn4aqA53nGz5s5Q1L0Jwu2AsqYnwHS0Gy3gg5RfzHI9dVp-6taGRIocEDIlfFocsdPTTMlA1uMTpU",
        currentApproval: 76,
        active: true,
    },
    {
        id: "biden",
        countryId: "USA",
        name: "Joe Biden",
        role: "President",
        party: "Democratic",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtt0aMo98STGcDPRlP0cXmXnqVA-2o0HtgViinjN1_7Az0JYZ0DHrIHN_5f3zuNR0sofL6HPNtCkigagxzrBaZqzJaYVa_SPcXsxf5_JdC_YRRAvGTNxN_wZlQweH-0HX4_5hXnX79v8JS6dUph9kwxXpO9VveEL3aZeG238ever8HAaaoM5HyIZG6xx-Yvh0yjU9w7kOzBijNbqUiEfJdltpLBNZlokbl--QO60MMHAkAO-94op9Eo9O52z4EzK6tI96XTBihPMTg", // Using capitol as placeholder or generic
        currentApproval: 41,
        active: true,
    }
];

const METRICS: Metric[] = [
    { id: "gdp_growth", category: "Economy", label: "GDP Growth", unit: "%" },
    { id: "inflation", category: "Economy", label: "Inflation", unit: "%" },
    { id: "approval", category: "Democracy", label: "Approval Rating", unit: "%" },
];

// --- SERVICE FUNCTIONS ---

export async function getTrendingLeaders(): Promise<LeaderWithCountry[]> {
    // Simulate DB delay
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Return top leaders by approval (mock logic)
    return LEADERS.sort((a, b) => b.currentApproval - a.currentApproval).map(leader => {
        const country = COUNTRIES.find(c => c.id === leader.countryId)!;
        return { ...leader, country };
    });
}

export async function getLeaderById(id: string): Promise<LeaderWithCountry | null> {
    await new Promise((resolve) => setTimeout(resolve, 50));
    const leader = LEADERS.find(l => l.id === id);
    if (!leader) return null;

    const country = COUNTRIES.find(c => c.id === leader.countryId)!;
    return { ...leader, country };
}

export async function getCountryById(id: string): Promise<Country | null> {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return COUNTRIES.find(c => c.id === id) || null;
}

export async function getTrendingCountries(): Promise<Country[]> {
    await new Promise((resolve) => setTimeout(resolve, 50));
    // Just return all for now
    return COUNTRIES;
}
