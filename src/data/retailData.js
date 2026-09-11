// src/data/retailData.js

export const RETAIL_TELEMETRY = [
    { value: "800+", label: "Stores Powered", color: "text-retail-navy" },
    { value: "99.9%", label: "Waste Reduction", color: "text-retail-red" },
    { value: "20+", label: "Global Markets", color: "text-retail-navy" },
];

export const RETAIL_PILLARS = [
    {
        icon: "point_of_sale",
        iconBg: "bg-blue-50",
        iconColor: "text-retail-blue",
        title: "Store Operations & POS Integration",
        description:
            "Seamlessly connect hundreds of multi-store POS terminals, Kitchen Order Tokens (KOT), and self-checkout kiosks directly into SAP S/4HANA for real-time sales reporting and automated cash settlement.",
        features: [
            "Real-time Sales Reconciliation",
            "Rule-based POS Archiving",
            "Zero-downtime Store Sync",
        ],
    },
    {
        icon: "inventory_2",
        iconBg: "bg-amber-50",
        iconColor: "text-retail-gold",
        title: "Intelligent Supply Chain & Waste Reduction",
        description:
            "Optimize automated store replenishment, supplier collaboration portals, and central warehouse distribution. Drastically cut inventory shrinkage and reduce perishable food waste to near zero.",
        features: [
            "Waste Reduced from 3% to 0.1%",
            "Demand-driven Replenishment",
            "Supplier Portal Automation",
        ],
    },
    {
        icon: "badge",
        iconBg: "bg-red-50",
        iconColor: "text-retail-red",
        title: "Workforce Dynamics & Shift Compliance",
        description:
            "Empower large store frontline teams and contract labor across manufacturing units through automated scheduling, biometric time tracking, and statutory compliance powered by UKG & Kronos.",
        features: [
            "UKG Dimensions Global Rollout",
            "Contract Workforce Governance",
            "Multi-plant Shift Optimization",
        ],
    },
];

export const RETAIL_CLIENTS = [
    {
        id: "sapphire",
        name: "Sapphire Foods India",
        logoAlt: "Sapphire Foods Logo",
        badge: "800+ Stores",
        badgeClass: "bg-red-100 text-retail-red",
        description:
            "Sapphire Foods is the largest franchisee of Yum Foods (a PepsiCo company) in India, operating over 800 stores. The organization manages a complex landscape of systems including POS, KOT, replenishment, HR & Payroll, and supplier portals, all integrated into SAP, while adhering to statutory and regulatory requirements as a publicly listed company.",
        scopeIcon: "integration_instructions",
        scopeLabel: "Scope of Engagement",
        scopeLead: "SAP S/4HANA Private Cloud (RISE) Migration & Integration:",
        scopeBody:
            "Executed a brownfield migration from on-prem S/4HANA to AWS Private Cloud, integrating Microsoft POS. Migrated two years of live data, archived legacy data with on/off access, and applied rule-based archiving for optimization. Enabled real-time multi-system integration, minimized downtime, and achieved major operational gains—eliminating unreconciled receivables and reducing missing/waste from 3% to 0.1% of COGS.",
        footerLeftIcon: "trending_down",
        footerLeft: "Waste: 3% → 0.1%",
        footerLeftClass: "text-emerald-700",
        footerRight: "AWS RISE Private Cloud",
        footerRightClass: "text-blue-700",
    },
    {
        id: "schreiber",
        name: "Schreiber Foods",
        logoAlt: "Schreiber Foods Logo",
        badge: "Global Scale",
        badgeClass: "bg-blue-100 text-blue-800",
        description:
            "Schreiber Foods, a global dairy giant with a presence in over 20 countries, is known for its commitment to quality and innovation across its operations. With a diverse workforce spread across regions, Schreiber focuses on delivering excellence through its manufacturing, logistics, and distribution capabilities.",
        scopeIcon: "groups",
        scopeLabel: "Scope of Engagement",
        scopeLead: "UKG Workforce Dimensions (WFD) Implementation:",
        scopeBody:
            "Standardized and streamlined workforce management processes across the United Kingdom, Germany, and India, with a focus on global implementation and multi-region labor compliance harmonization.",
        footerLeftIcon: "public",
        footerLeftIconClass: "text-retail-blue",
        footerLeft: "UK • Germany • India",
        footerLeftClass: "text-slate-700",
        footerRight: "UKG Dimensions",
        footerRightClass: "text-emerald-700",
    },
    {
        id: "parle",
        name: "Parle Products",
        logoAlt: "Parle Logo",
        badge: "Est. 1929",
        badgeClass: "bg-amber-100 text-amber-800",
        description:
            "Parle: Since its incorporation in 1929, Parle has grown to become India's leading manufacturer of biscuits and confectionery. As the makers of the world's largest-selling biscuit, the brand symbolizes quality, nutrition, and superior taste across widespread manufacturing plants and distribution hubs.",
        scopeIcon: "schedule",
        scopeLabel: "Scope of Engagement",
        scopeLead: "Kronos Implementation & Support:",
        scopeBody:
            "Delivered end-to-end implementation and rollout of Kronos Time & Attendance and Contract Workforce Management across multiple plants and distribution centers. Configured time tracking, shift scheduling, leave management, and statutory labor compliance; ensured seamless payroll/HR integration with continuous SLA-backed operational support.",
        footerLeftIcon: "factory",
        footerLeftIconClass: "text-retail-red",
        footerLeft: "Multi-Plant Scale",
        footerLeftClass: "text-slate-700",
        footerRight: "Kronos & Contract WFM",
        footerRightClass: "text-amber-800 font-bold",
    },
];

export const RETAIL_MATRIX = [
    {
        domain: "Store POS & Settlement",
        painPoint: "Disjointed POS terminals, delayed sales sync, 10% unreconciled receivables",
        intervention: "Multi-system SAP S/4HANA integration with automated daily settlement engine",
        metric: "Zero Unreconciled Receivables",
        metricClass: "text-emerald-600",
    },
    {
        domain: "Inventory & Food Waste",
        painPoint: "Perishable spoilage, inaccurate store replenishment, 3% missing/waste of COGS",
        intervention: "Demand-driven replenishment, rule-based stock control, automated supplier portals",
        metric: "Waste Reduced from 3% to 0.1% COGS",
        metricClass: "text-emerald-600",
    },
    {
        domain: "Cloud Infrastructure",
        painPoint: "On-premise hardware constraints, database bloat, prolonged downtime risk",
        intervention: "SAP RISE brownfield migration to AWS Private Cloud with switch on/off archive access",
        metric: "Minimal Downtime • 2-Year Live Sync",
        metricClass: "text-blue-600",
    },
    {
        domain: "Labor & Contract Workforce",
        painPoint: "Dispersed plants, fragmented attendance logs, manual statutory compliance risk",
        intervention: "Global UKG / Kronos deployment with contract workforce lifecycle tracking",
        metric: "100% Audit & Labor Compliance",
        metricClass: "text-retail-navy",
    },
];