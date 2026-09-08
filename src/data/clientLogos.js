// Optional metadata per logo, keyed by filename (without extension).
// If a logo's filename isn't listed here, it still renders — just
// without a tagline underneath. Add entries as you add real clients.
export const CLIENT_TAGLINES = {
    "Adani Logo": "Renewables & Infra",
    "ABP Logo": "Media & Publishing",
    "times-of-india": "Media & Publishing",
    "Abbott Laboratories Logo": "Healthcare",
    "Advanz Pharma Logo": "Pharma",
    "APMT": "Ports & Logistics",
    "Axel Springer Logo": "Global Media",
    "BBC Logo": "Broadcasting Corp",
    "Blue Star": "Engineering",
    "Cohizon logo": "IT & Consulting",
    "Cummins Logo": "Power Systems",
    "Dr. Reddy's Laboratories Logo": "Laboratories",
    "Ester Industries Ltd": "Chemicals",
    "Genera Electric Company": "Power & Industrial",
    "Goldman Sachs Logo": "Financial Services",
    "Hindustan Times Logo": "Media & Publishing",
    "HomeLane Logo": "Food & Beverage",
    "JSW Group Logo": "Steel & Energy",
    "K12 Logo": "Education",
    "KFC Logo": "QSR & Food",
    "Kirloskar": "Pumps & Engines",
    "Lead School": "Education",
    "Mother Dairy": "FMCG",
    "National Media Group": "Media & Publishing",
    "NAYARA Energy": "Energy",
    "Parle Logo": "FMCG Leader",
    "Pizza Hut Logo": "QSR & Food",
    "Primefocus": "Media & Entertainment",
    "Rediff Logo": "Media & Publishing",
    "Roquette Logo": "Food & Ingredients",
    "Rubicon Research": "Pharma & Biotech",
    "Schreiber-logo-hi-res-color": "Dairy & Food",
    "Shapoorji_Pallonji_Group_logo.svg": "Construction & Infra",
    "Skoda Volkswagen Logo": "Automotive Group",
    "Sterlite Power": "Power Transmission",
    "Sula Vineyards": "Wines & Beverages",
    "The Globe and Mail": "Media & Publishing",
    "Times of India logo": "Media & Publishing",
    "Toyota Logo": "Mobility & Auto",
    "Viacom18 Logo": "Entertainment",
    "Ultratech Cement Logo": "Cement",
    "Star Television logo": "Network & Media",
    "UTI International Logo": "Financial Services"
};

// Turns "hindustan-times" into "Hindustan Times" as a fallback display
// name, used only if you don't want to bother naming every client above.
export function filenameToLabel(filename) {
    return filename
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}