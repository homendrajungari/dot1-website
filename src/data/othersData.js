// src/data/othersData.js

// --- Client logo assets ---

import adaniLogo from "../assets/img/others/Adani Logo.png";
import sterliteLogo from "../assets/img/others/Sterlite Power.jpg";
import apmLogo from "../assets/img/others/apmt.png";
import pharmaPhoto from "../assets/img/others/pharmaceutical.jpg";


export const CERTIFICATIONS = [
    { label: "CERTIFIED SAP GOLD PARTNER", variant: "outline" },
    { label: "ANDERSEN CONSULTING MEMBER FIRM", variant: "solid" },
];

export const HERO_TELEMETRY_BADGES = [
    {
        text: "INFRASTRUCTURE TELEMETRY | Smart Port & Energy Grid Sync",
        pulse: true,
    },
    {
        icon: "cloud_sync",
        text: "SAP S/4HANA & UKG Cloud Framework",
        hideOnMobile: true,
    },
];

export const HERO_METRICS = [
    { value: "200,000+", label: "Workforce Unified" },
    { value: "4+ Continents", label: "Global Deployment" },
    {
        value: "1 Month Ahead",
        label: "S/4HANA Go-Live Acceleration",
        highlight: true,
    },
    { value: "Dual-Instance", label: "First-in-History UKG Merger" },
];

export const PILLARS = [
    {
        number: "01",
        icon: "precision_manufacturing",
        title: "Heavy Infrastructure & Asset Lifecycle Management",
        description:
            "Large-scale project control, CAPEX execution, predictive maintenance, multi-modal logistics, and container terminal automation across capital-heavy enterprises.",
        points: [
            "CAPEX & Project Systems Tracking",
            "Multi-Modal Logistics Integration",
            "Terminal Operating System (TOS) Sync",
        ],
    },
    {
        number: "02",
        icon: "dns",
        title: "Global SAP S/4HANA Private Cloud & RISE Migration",
        description:
            "ECC to S/4HANA RISE on private cloud, multi-entity BOM optimization, international peripheral system integration across India & LatAm/Brazil, and GCP data archival.",
        points: [
            "Cross-Continental Data Pipelines",
            "Switch-Mode Non-Transactional Archival",
            "Automated BOM Cleansing & Alignment",
        ],
    },
    {
        number: "03",
        icon: "groups_3",
        title: "Enterprise Workforce Dimensions & Contract Labor Governance",
        description:
            "Multi-plant UKG/Kronos rollouts, shift & wage cost management, automated contract labor compliance, gate pass telemetry, and multi-country regulatory alignment.",
        points: [
            "Statutory Labor Standard Enforcement",
            "Automated Dynamic Shift Roster",
            "Biometric Access & Compliance Linking",
        ],
    },
];

export const FLAGSHIP_CLIENTS = [
    {
        id: "adani",
        logo: adaniLogo,
        logoAlt: "Adani Group logo",
        logoTreatment: "contained", // white background, logo centered/contained
        tag: "GLOBAL DIVERSIFIED CONGLOMERATE • UKG / KRONOS WFM",
        description:
            "Adani Group is one of India's largest conglomerates, with a workforce of 200,000+ and revenue of approximately $12 billion. The group operates across multiple sectors including Mining, Edible Oils & Foods, Solar Manufacturing, Roads, Metro and Rail, Airports, Integrated Resource Management, Agro, Defence & Aerospace, Water, and Data Centers.",
        scope:
            "UKG/Kronos Workforce Management Implementation – DOT1 deployed Kronos across all business units to unify workforce processes. Phase 1 covered 15 plants across Airports, Rail, and other divisions (including 15 international airports and 140 sites); Phase 2 integrated Wilmar across 22 plants. The project introduced wage cost management, standardized approvals, and achieved the first-ever merger of two Kronos instances in UKG history. DOT1 continues to support and optimize new sites, driving efficiency, accuracy, and compliance.",
        tags: [
            "200,000+ Workforce",
            "15 Airports & 140 Sites",
            "First-Ever Kronos Dual-Instance Merger",
            "Wilmar 22 Plants",
        ],
    },
    {
        id: "sterlite",
        logo: sterliteLogo,
        logoAlt: "Sterlite Power logo",
        logoTreatment: "contained",
        tag: "GLOBAL POWER TRANSMISSION • SAP S/4HANA RISE",
        description:
            "Sterlite Power is a large power transmission company running SAP ECC, planning a migration to SAP S/4 HANA RISE across four lines of business, including operations in Brazil. The company required a seamless migration while maintaining integration with multiple peripheral systems and minimizing operational downtime.",
        scope:
            "SAP S/4 HANA Private Cloud Implementation and Migration – Implemented S/4 HANA on private cloud, integrated all periphery systems across Indian and Brazilian lines of business, optimized the SAP BOM, and managed migration of large volumes of transactional and attachment data. Delivered seamless integration, archived non-transactional data with GCP in a 'switch on/off' mode, minimized downtime, and achieved go-live one month ahead of schedule.",
        tags: [
            "S/4HANA Private Cloud",
            "Brazil & India Rollout",
            "GCP Data Archival",
            "Go-Live 1 Month Ahead",
        ],
    },
    {
        id: "apm",
        logo: apmLogo,
        logoAlt: "APM Terminals logo",
        logoTreatment: "contained",
        tag: "LIFTING GLOBAL TRADE • UKG WORKFORCE DIMENSIONS (WFD)",
        description:
            "APM Terminals, a key division of the Maersk Group, operates a global network of ports and terminals, facilitating international trade and logistics with a strong emphasis on safety, efficiency, and innovation.",
        scope:
            "UKG Workforce Dimensions (WFD) Implementation and Support – Phase 1: India rollout streamlining workforce management processes including time tracking, leave management, and compliance. Phase 2: Multi-country deployment across the Nordics, Costa Rica, Bahrain, and Nigeria, tailored to regional regulations while maintaining a unified global framework.",
        tags: [
            "UKG WFD Global Suite",
            "Phase 1: India Rollout",
            "Phase 2: Nordics, Costa Rica, Bahrain, Nigeria",
            "Global Compliance Framework",
        ],
    },
    {
        id: "pharma",
        logo: pharmaPhoto,
        logoAlt: "Leading Pharmaceutical Company manufacturing & API capsules",
        logoTreatment: "photo", // full-bleed cover photo instead of a contained logo
        tag: "GLOBAL PHARMA & API LEADER • KRONOS WORKFORCE MANAGEMENT",
        description:
            "Leading Pharmaceutical Company, India. Established in 1984, the client set up their laboratories with the vision of making medicines accessible to everyone. Starting with the manufacture of active ingredients (APIs) for Ibuprofen and Methyldopa, they later expanded into formulations. By 1988, they became India's largest exporter of Ibuprofen API, with sales to the US, Spain, Italy, and Japan, and in 1990 began exporting APIs for Norfloxacin and Ciprofloxacin to Europe and the Far East—a first for an Indian pharmaceutical company.",
        scope:
            "Kronos Implementation and Support – Implementation of Kronos Time & Attendance, Leave Management, and Contract Workforce Management across multiple manufacturing facilities. DOT1 also provided ongoing Kronos support to manage day-to-day operational issues, ensure compliance with labor regulations, and optimize workforce management processes.",
        tags: [
            "Ibuprofen API Exporter",
            "Contract Labor Governance",
            "Time & Attendance Automation",
            "Manufacturing Multi-Facility AMS",
        ],
    },
];

export const IMPACT_MATRIX = [
    {
        area: "Conglomerate Workforce Unification",
        client: "Adani Group Multi-Sector",
        painPoint:
            "Fractured workforce tracking across distinct holding companies; duplicate instances causing payroll overhead and compliance exposure.",
        intervention:
            "Executed the first dual-instance Kronos merger in UKG history; unified 140 sites and Wilmar operations under standardized wage-cost controls.",
        metric: "100% Unified UKG Instance across 200k+ workforce",
    },
    {
        area: "Power Transmission Cloud Migration",
        client: "Sterlite Power Brazil & India",
        painPoint:
            "Complex legacy SAP ECC architecture across international borders; heavy attachment bloat threatening downtime during cutover.",
        intervention:
            "Private cloud S/4HANA RISE implementation with BOM optimization, multi-peripheral integration, and switch-mode GCP cold data archival.",
        metric: "Go-Live Achieved 1 Month Ahead of Schedule",
    },
    {
        area: "Global Maritime Port Governance",
        client: "APM Terminals (Maersk Group)",
        painPoint:
            "Disparate statutory compliance standards across sovereign port jurisdictions (Nordics, LatAm, Middle East, and West Africa).",
        intervention:
            "Two-phase rollout of UKG Workforce Dimensions (WFD); centralizing labor scheduling, attendance, and local labor treaty parameters.",
        metric: "Multi-Continent Unified WFD Framework",
    },
    {
        area: "Regulated Pharma Contract Workforce",
        client: "Leading Pharmaceutical Company",
        painPoint:
            "High turnover in API manufacturing contract staffing risking non-compliance with strict export audits and statutory wage mandates.",
        intervention:
            "Integrated Kronos Time & Attendance with Contract Workforce Management module; biometric validation with automated compliance gating.",
        metric: "Zero-Gap Labor Compliance & Automated Audit Trail",
    },
];