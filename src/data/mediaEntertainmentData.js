// src/data/mediaEntertainmentData.js

import Dh from "../assets/img/media/Dh.png"
import Pft from "../assets/img/media/prime.png"
import Rediff from "../assets/img/media/rediff.png"
import Times from "../assets/img/media/times.png"
import Viacom from "../assets/img/media/viacom.png"
import Mathrubhumi from "../assets/img/media/mathrubhumi.png"

export const NARRATIVE_CARDS = [
    {
        icon: "auto_stories",
        iconBg: "bg-primary-container",
        title: "Industry Evolution",
        text: "The media industry is fast-evolving, driven by the shift from traditional print to digital-first publishing. Organizations are under constant pressure to deliver high-quality content efficiently while managing multiple channels and revenue streams. As the industry embraces digital transformation, seamless integration between editorial, ad operations, and distribution workflows has become critical.",
    },
    {
        icon: "verified",
        iconBg: "bg-corporate-red",
        title: "25-Year Practice Tenet",
        text: "With over 25 years of industry expertise, DOT1 enables media organizations to modernize and unify their processes across print, broadcast, and digital platforms. Our deep experience in process optimization, system configuration, and IT landscape modernization helps clients streamline operations, improve collaboration, and accelerate their digital transformation journey.",
    },
    {
        icon: "hub",
        iconBg: "bg-primary-container",
        title: "Integrated Solutions",
        text: "Through our integrated media solutions—Ad Craft, SD Craft, Layout-X, and others—DOT1 empowers media enterprises to bridge the gap between operational challenges and growth objectives. From ad management and sales distribution to page planning and digital layout, our solutions enhance efficiency, accuracy, and visibility across the entire content and revenue lifecycle.",
    },
];

export const TELEMETRY_STATS = [
    {
        label: "DOMAIN BENCHMARK",
        value: "25+ Years",
        caption: "Dedicated Media Practice Leadership",
    },
    {
        label: "ENTERPRISE SCALE",
        value: "6+ Conglomerates",
        caption: "Global Flagship Enterprise Clients",
    },
    {
        label: "RELIABILITY SLA",
        value: "100% Continuity",
        caption: "Zero-Breakdown On-Air & Print Run",
    },
    {
        label: "CORE ERP EXCELLENCE",
        value: "SAP IS-Media",
        caption: "End-to-End Modernization & PMO",
    },
];

export const SOLUTION_PILLARS = [
    {
        id: "ad-craft",
        tag: "REVENUE ENGINE",
        icon: "campaign",
        title: "Ad Craft",
        subtitle: "Unified Ad Management & Booking",
        description:
            "Centralizes multi-channel advertising booking across Print (Display, Classifieds), Broadcast linear spots, and Digital impression properties. Real-time rate cards, discount matrices, agency commissions, and automated credit exposure checks.",
        features: [
            "Cross-media Package Management",
            "Dynamic Billing & Deviation Caps",
            "Seamless SAP PPI Integration",
        ],
    },
    {
        id: "sd-craft",
        tag: "FULFILLMENT",
        icon: "local_shipping",
        title: "SD Craft",
        subtitle: "Circulation & Physical Distribution",
        description:
            "End-to-end management of reader subscriber lifecycle, agent distribution networks, institutional supply agreements, transit logistics, unsold return processing, and real-time depot reconciliation.",
        features: [
            "Distribution Route Master Plan",
            "Subscriber Direct Billing & SMS",
            "Agent Ledger & GST Compliance",
        ],
    },
    {
        id: "layout-x",
        tag: "PRE-PRESS",
        icon: "dashboard_customize",
        title: "Layout-X",
        subtitle: "Page Planning & Prepress Automation",
        description:
            "Automated edition layout generation, digital page dummying, color position reservations, and two-way handshake with pre-press ripping stations, cutting editorial lead times by up to 40%.",
        features: [
            "Geometric Ad Placement Logic",
            "Multi-edition Master Synchronizer",
            "High-density PDF Preflight Validation",
        ],
    },
    {
        id: "sap-is-media",
        tag: "ERP EXCELLENCE",
        icon: "account_tree",
        title: "SAP IS-Media",
        subtitle: "Core ERP Optimization & Migration",
        description:
            "Deep architectural intervention for enterprise media backbones. Heavy custom code elimination, clean core migration pathways, PMO governance, and high-performance consolidation of Advertisement and Subscription modules.",
        features: [
            "Custom Code & Debt Reduction",
            "2027 EOL Migration Strategy",
            "Media Production Planning (PP-Media)",
        ],
    },
];

export const CLIENT_FILTERS = [
    { id: "all", label: "All Clients (6)" },
    { id: "publishing", label: "Broadsheet & Publishing" },
    { id: "broadcast", label: "Broadcast & Television" },
    { id: "digital", label: "Digital Media & Tech" },
];

export const CLIENTS = [
    {
        id: "times",
        name: "Times Group",
        category: "publishing",
        categoryLabel: "Broadsheet & Publishing",
        badge: "GLOBAL RECORD",
        logo: Times,
        blurb:
            "Largest English broadsheet readership globally; among the oldest media conglomerates in the world.",
        scope:
            "Managed two mission-critical SAP landscapes (Advertisement–PPI and Subscription–Finance) nearing hardware/product EOL by 2027. PMO-led business-as-usual (BAU) stability, custom code reduction, landscape standardization, systemic cost efficiency, and implementation of the proprietary Media Verse suite.",
        statusLabel: "Dual SAP Landscapes (PPI/Finance)",
        dossier: {
            sub: "Largest English Broadsheet Readership Globally",
            desc: "One of the oldest media conglomerates in the world, publishing flagship titles including The Times of India and The Economic Times.",
            metrics: [
                { label: "Core Platforms", value: "SAP PPI & SAP Finance" },
                { label: "Modernization Target", value: "Hardware/Product 2027 EOL" },
                { label: "Delivery Focus", value: "PMO BAU Stability & Code Reduction" },
                { label: "Proprietary Tech", value: "Media Verse Suite Implementation" },
            ],
        },
    },
    {
        id: "viacom",
        name: "Viacom 18 Media Pvt. Ltd.",
        category: "broadcast",
        categoryLabel: "Broadcast & Television",
        badge: "NETWORK CONGLOMERATE",
        logo: Viacom,
        blurb:
            "Leading entertainment powerhouse with premier networks including Colors, MTV, Nick, SONIC, Vh1, Comedy Central, and Viacom18 Studios.",
        scope:
            "Comprehensive enterprise SAP support, strategic enhancement projects across broadcast operations, SAP Business Intelligence (BI) performance optimization, and mission-critical Kronos Workforce Dimensions operations support for distributed studio personnel.",
        statusLabel: "SAP BI & Kronos Dimensions",
        dossier: {
            sub: "Major Media Conglomerate",
            desc: "Entertainment powerhouse operating multi-genre linear broadcast channels, digital video networks, and studio productions.",
            metrics: [
                { label: "Channel Network", value: "Colors, MTV, Nick, Vh1, SONIC" },
                { label: "BI Capability", value: "SAP Business Intelligence (BI)" },
                { label: "Workforce Tool", value: "Kronos Workforce Dimensions" },
                { label: "Support Tier", value: "Continuous Enterprise SLA" },
            ],
        },
    },
    {
        id: "rediff",
        name: "Rediff.com",
        category: "digital",
        categoryLabel: "Digital Media & Tech",
        badge: "NASDAQ: REDF",
        logo: Rediff,
        blurb:
            "Pioneering Indian internet portal providing digital news content, enterprise communications, and transactional commerce across millions of daily active users.",
        scope:
            "Multi-year SAP CRM support, architectural enhancements, transactional order synchronization, and integration with large-scale digital advertising customer relationship platforms.",
        statusLabel: "SAP CRM Support & Upgrades",
        dossier: {
            sub: "Nasdaq: REDF | Internet Pioneer",
            desc: "Pioneering Indian internet portal providing digital content, enterprise email solutions, and online shopping services.",
            metrics: [
                { label: "Primary Architecture", value: "SAP CRM Enterprise" },
                { label: "Exchange Listing", value: "Nasdaq: REDF" },
                { label: "Integration", value: "Digital Ad Platform & Email" },
                { label: "Engagement", value: "Support & Lifecycle Enhancements" },
            ],
        },
    },
    {
        id: "pft",
        name: "Prime Focus Technologies (PFT)",
        category: "digital",
        categoryLabel: "Digital Media & Tech",
        badge: "MULTI-CONTINENT",
        logo: Pft,
        blurb:
            "Technology subsidiary of Prime Focus, global benchmark in media services and cloud-enabled WorldSourcing workflows.",
        scope:
            "Full lifecycle SAP Implementation, complex multi-region international rollout across UK and USA territories, and ongoing Level 2/Level 3 SAP enterprise functional support.",
        statusLabel: "UK & USA Rollout Leadership",
        dossier: {
            sub: "Global Benchmark in M&E WorldSourcing",
            desc: "Technology subsidiary of Prime Focus, delivering hybrid cloud-enabled media ERP solutions to major Hollywood studios and global broadcasters.",
            metrics: [
                { label: "Global Coverage", value: "Roll-out to UK & USA Territories" },
                { label: "Core System", value: "SAP Enterprise Implementation" },
                { label: "Operations Model", value: "Hybrid Cloud WorldSourcing" },
                { label: "Support Scope", value: "Multi-Timezone Operational Support" },
            ],
        },
    },
    {
        id: "mathrubhumi",
        name: "Mathrubhumi",
        category: "publishing",
        categoryLabel: "Broadsheet & Publishing",
        badge: "REGIONAL BENCHMARK",
        logo: Mathrubhumi,
        blurb:
            "Premier Malayalam daily newspaper in Kerala, India with vast print circulation and digital broadcast assets.",
        scope:
            "End-to-end SAP Implementation, 24/7 dedicated enterprise SAP Support, and rollout of the custom media-specific Production Planning module in SAP tailored to high-speed web offset presses.",
        statusLabel: "Media PP Module Implementation",
        dossier: {
            sub: "Premier Malayalam Daily Newspaper",
            desc: "One of the most trusted regional publishing institutions in Kerala, India with high-volume print runs and television channels.",
            metrics: [
                { label: "Specific Module", value: "Production Planning (PP) in SAP" },
                { label: "Geographic Focus", value: "Kerala Regional Benchmark" },
                { label: "Deployment", value: "Full SAP Implementation" },
                { label: "Print Fleet", value: "High-Speed Web Offset Integrations" },
            ],
        },
    },
    {
        id: "deccan",
        name: "Deccan Herald (The Printers Mysore)",
        category: "publishing",
        categoryLabel: "Broadsheet & Publishing",
        badge: "7 EDITIONS",
        logo: Dh,
        blurb:
            "Historic English daily in Karnataka with 7 printing editions and flagship sister publication Prajavani.",
        scope:
            "Full SAP Implementation, continuous SAP Functional Support, media-specific Production Planning configuration, and deep automated Pre-Press system integration for multi-plant output.",
        statusLabel: "Pre-Press System Integration",
        dossier: {
            sub: "Historic Karnataka Daily with 7 Editions",
            desc: "Esteemed English newspaper publisher of Deccan Herald and Prajavani with extensive coverage across Southern India.",
            metrics: [
                { label: "Printing Plants", value: "7 Regional Print Editions" },
                { label: "Key Modules", value: "SAP PP + Pre-Press Link" },
                { label: "Sister Publication", value: "Prajavani Daily" },
                { label: "Lifecycle Status", value: "Live Enterprise Support" },
            ],
        },
    },
];

export const BENCHMARK_MATRIX = [
    {
        domain: "Cross-Channel Ad Booking",
        vulnerability:
            "Siloed rate cards, manual agency discounts, delayed credit checks, duplicate booking risks.",
        intervention:
            "Ad Craft consolidated single-window engine with strict credit exposure governance.",
        outcome: "18% Faster Cycle",
    },
    {
        domain: "Circulation Logistics",
        vulnerability:
            "Disjointed agent ledgers, manual unsold copies reconciliation, latency in subscription billing.",
        intervention:
            "SD Craft dynamic depot route sequencing, automated billing, and live drop tracking.",
        outcome: "99.4% Billing Accuracy",
    },
    {
        domain: "Pre-Press & Editorial Dummies",
        vulnerability:
            "Manual page pagination errors, ad collision conflicts, delayed plate production for multi-editions.",
        intervention:
            "Layout-X automated edition dummying with direct RIP station integration and conflict locks.",
        outcome: "40% Reduced Deadlines",
    },
    {
        domain: "SAP IS-Media Architecture",
        vulnerability:
            "Unmanaged custom code bloat, looming 2027 EOL support cutoffs, unsustainable maintenance TCO.",
        intervention:
            "PMO-guided code remediation, standard SAP IS-Media core alignment, and Clean Core migration.",
        outcome: "35% Lower Run Costs",
    },
];