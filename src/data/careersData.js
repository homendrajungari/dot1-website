// All content data for the Careers page.
// Complete literal Tailwind class strings are used throughout —
// never interpolated fragments — so Tailwind's static scanner can see them.

export const CAREERS_STATS = [
    {
        id: "roles",
        value: "15+",
        label: "Active Practice Roles",
        labelClass: "text-xs font-bold uppercase tracking-wider text-blue-600 mt-1",
        description: "Specialized tracks across SAP S/4HANA & UKG Suites.",
    },
    {
        id: "mentorship",
        value: "100%",
        label: "Direct Mentorship",
        labelClass: "text-xs font-bold uppercase tracking-wider text-amber-600 mt-1",
        description: "Direct engagement alongside Managing Directors.",
    },
    {
        id: "network",
        value: "Global",
        label: "Network Access",
        labelClass: "text-xs font-bold uppercase tracking-wider text-emerald-600 mt-1",
        description: "Andersen Consulting member firm international reach.",
    },
    {
        id: "advise",
        value: "Advise",
        label: "Deliver • Optimize",
        labelClass: "text-xs font-bold uppercase tracking-wider text-indigo-600 mt-1",
        description: "Continuous upskilling with proprietary tools & labs.",
    },
];

export const FILTER_CATEGORIES = [
    { id: "all", label: "All Openings (15)" },
    { id: "sap", label: "SAP Practice (10)" },
    { id: "kronos", label: "UKG / Kronos Practice (4)" },
    { id: "tech", label: "Engineering & Technology (1)" },
];

const LINKEDIN_JOBS_URL =
    "https://www.linkedin.com/company/dot1-solutions-pvt-ltd-/jobs/";

export const JOB_LISTINGS = [
    {
        id: "kronos-integration-consultant",
        category: "kronos",
        badgeLabel: "UKG / Kronos WFM",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200",
        tagLabel: "Full Time • Hybrid / Client Sites",
        title: "Kronos Integration Consultant",
        description:
            "Architect and implement bi-directional connectors between UKG Workforce Dimensions / Central and enterprise ERPs, payroll pipelines, and biometric devices.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "kronos-application-consultant",
        category: "kronos",
        badgeLabel: "UKG / Kronos WFM",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200",
        tagLabel: "Full Time • Practice Delivery",
        title: "Kronos Application Consultant",
        description:
            "Lead functional configurations for Time & Attendance, Accruals, Advanced Scheduling, and Multi-Shift Labor Governance across manufacturing and retail.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "java-consultant",
        category: "tech",
        badgeLabel: "Digital Solutions",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200",
        tagLabel: "Full Time • Tech Center",
        title: "Java Consultant",
        description:
            "Build robust middleware services, enterprise microservices, and backend APIs powering DOT1's proprietary accelerators (Ad Craft, ConKraft).",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "kronos-project-manager",
        category: "kronos",
        badgeLabel: "UKG / Kronos WFM",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200",
        tagLabel: "Leadership • Multi-Plant Delivery",
        title: "Kronos Project Manager",
        description:
            "Drive multi-plant UKG enterprise implementations, manage milestone delivery, stakeholder expectations, and zero-defect SLA compliance.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "kronos-service-delivery-manager",
        category: "kronos",
        badgeLabel: "UKG / Kronos WFM",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200",
        tagLabel: "Operations & Governance",
        title: "Kronos Service Delivery Manager",
        description:
            "Oversee continuous Application Management Services (AMS), manage escalation matrices, client retention, and ongoing labor policy optimizations.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-sd-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Sales & Distribution • S/4HANA",
        title: "SAP SD Consultant",
        description:
            "Configure and deliver Order-to-Cash (O2C) lifecycles, pricing procedures, GST e-invoicing compliance, and billing engine integrations.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-mm-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Materials Management • Procure-to-Pay",
        title: "SAP MM Consultant",
        description:
            "Deliver Procure-to-Pay (P2P) automation, inventory valuation, vendor portal connectivity, and statutory tax procedures.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-fico-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Financial & Controlling",
        title: "SAP FICO Consultant",
        description:
            "Architect general ledger, accounts payable/receivable, asset accounting, profitability analysis (CO-PA), and multi-currency consolidation.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-pp-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Production Planning & Control",
        title: "SAP PP Consultant",
        description:
            "Lead shop-floor control, Bill of Materials (BOM), capacity planning, MRP runs, and repetitive/discrete manufacturing flows.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-wm-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Warehouse Management & EWM",
        title: "SAP WM Consultant",
        description:
            "Implement storage bin strategies, transfer orders, inbound/outbound logistics, and barcode/RF picking workflows.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-qm-consultant",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Quality Management & Inspection",
        title: "SAP QM Consultant",
        description:
            "Configure inspection lots, sampling plans, quality certificates, and defect notifications for pharmaceutical and discrete engineering clients.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-is-media-consultant",
        category: "sap",
        badgeLabel: "Industry Solution",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200",
        tagLabel: "Media, Publishing & Broadcast",
        title: "SAP IS Media Consultant",
        description:
            "Deliver advertising management (M/AM), circulation and subscription sales (M/SD), and intellectual property royalty accounting.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-is-retail-consultant",
        category: "sap",
        badgeLabel: "Industry Solution",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200",
        tagLabel: "Omni-Channel Retail & QSR",
        title: "SAP IS Retail Consultant",
        description:
            "Deploy automated replenishment architectures, master data hierarchies, POS interfaces, and markdown/promotional management.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-is-auto-consultant",
        category: "sap",
        badgeLabel: "Industry Solution",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200",
        tagLabel: "Automotive & Smart Assembly",
        title: "SAP IS Auto Consultant",
        description:
            "Configure Just-In-Time (JIT) / Just-In-Sequence (JIS) deliveries, handling unit management, and OEM supplier schedule agreements.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
    {
        id: "sap-project-manager",
        category: "sap",
        badgeLabel: "SAP Practice",
        badgeClass:
            "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200",
        tagLabel: "Enterprise Transformation & Cloud",
        title: "SAP Project Manager",
        description:
            "Direct end-to-end SAP S/4HANA migrations, RISE program governance, multi-vendor orchestrations, and post-go-live hypercare stabilization.",
        applyUrl: LINKEDIN_JOBS_URL,
    },
];

export const CULTURE_ITEMS = [
    {
        id: "career-arc",
        icon: "fa-solid fa-chart-line",
        iconWrapClass:
            "w-9 h-9 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm",
        title: "Accelerated Career Arc",
        description:
            "Work on high-stakes Fortune 500 implementations with direct visibility to executive stakeholders.",
    },
    {
        id: "certification",
        icon: "fa-solid fa-graduation-cap",
        iconWrapClass:
            "w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm",
        title: "Continuous Certification",
        description:
            "Structured sponsorship for official SAP S/4HANA and UKG Workforce Dimensions certifications.",
    },
    {
        id: "mobility",
        icon: "fa-solid fa-globe",
        iconWrapClass:
            "w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm",
        title: "Global Mobility",
        description:
            "Cross-border project opportunities through the Andersen Consulting global member firm network.",
    },
];

export const LINKEDIN_JOBS_LINK = LINKEDIN_JOBS_URL;