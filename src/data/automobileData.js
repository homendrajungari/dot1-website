// Hero image (swap for a local ES import once downloaded to src/assets/img/)

import automobileHeroImage from "../assets/img/automobile-hero.jpeg";

export const HERO_IMAGE_URL = automobileHeroImage;

export const HERO_METRICS = [
    {
        id: "plants",
        value: "Global Plants",
        label: "Multi-Facility Rollouts",
        valueColor: "text-primary",
    },
    {
        id: "compliance",
        value: "100%",
        label: "Statutory Compliance",
        valueColor: "text-corporate-red",
    },
    {
        id: "supply-chain",
        value: "Real-Time",
        label: "Supply Chain & Inventory",
        valueColor: "text-primary",
    },
    {
        id: "hypercare",
        value: "Zero-Downtime",
        label: "One SAP Hypercare",
        valueColor: "text-primary-container",
    },
];

export const PRACTICE_PILLARS = [
    {
        id: "assembly-ops",
        icon: "conveyor_belt",
        title: "Assembly Operations & Plant Logistics",
        description:
            "Streamlined MES and ERP coordination, automated line replenishment, inventory tracking, and synchronized tier-1 vendor supply chains.",
        highlights: [
            "Just-In-Time Sequencing",
            "Shop Floor Integration",
            "Warehouse Management",
        ],
    },
    {
        id: "s4hana-core",
        icon: "domain",
        title: "Global S/4HANA Core & Multi-Entity Rollouts",
        description:
            "Company code standardizations, multi-currency accounting migration (USD to EUR), and global plant rollouts across European and Asian production hubs.",
        highlights: [
            "Multi-Region Company Codes",
            "Hypercare SLA Framework",
            "Automated Used Car Lifecycle",
        ],
    },
    {
        id: "workforce-governance",
        icon: "badge",
        title: "Workforce Dynamics & Shop Floor Governance",
        description:
            "Centralized time & attendance, touchless biometric capture, shift optimization, and automated shop-floor payroll compliance powered by UKG WFM.",
        highlights: [
            "Predictive Shift Scheduling",
            "Role-Based Access Governance",
            "Real-Time Labor Telemetry",
        ],
    },
];

export const FLAGSHIP_CLIENTS = [
    {
        id: "skoda-vw",
        logoUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDi0ULMyA0wZiRr__7uwh3QPAZ3AqDrrVJZnkZalVsCwP5eFooftjHe2lfQmrqrkslohR6oxI1km0o_ruirlecVvWNmCf_Z4yYgyvWsMp1VxelvVIdp08DbBBSuBpdRSSBSlLrqeh9WyERhDPWagh1zYaCOFD8-CqWKtHdxZ5MulXlC_GQG_k7FG9srk1I73wA0ZjrVk-KPVtLgxgp5Ezjp-LpCqTT1jQYkjZKqRZ7E6CMXBZluIK6oVg",
        logoAlt: "Škoda Volkswagen Group",
        badge: "GLOBAL AUTOMOTIVE LEADER • ONE SAP S/4HANA",
        summary:
            "Skoda undertook an SAP S/4 HANA implementation to streamline operations across its business functions. Following the migration to One SAP, the system faced instability, impacting day-to-day transactions and process efficiency.",
        scopeTitle: "SCOPE OF ENGAGEMENT",
        scopeDescription:
            "End-to-End SAP Company Code Deployment & Optimized AMS Support – DOT1 deployed a dedicated solutioning team to stabilize the SAP landscape, conduct root-cause analysis, and drive proactive optimizations. The engagement included extended Hypercare for business continuity, process automation, and module-level efficiency improvements. Provided AMS support for global rollouts (GTL Phase-II, PEC Vietnam, CSN Plants), executed currency migration (USD to EUR) for compliance, and automated the Used Car Process to enhance accuracy and tracking.",
        tags: [
            "One SAP Landscape",
            "PEC Vietnam & CSN Plants Rollout",
            "USD → EUR Currency Migration",
            "Automated Used Car System",
        ],
    },
    {
        id: "toyota",
        logoUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAYprbFZhrjY33DR5JRQlJt4lwhAHM3SuS27upFQGQ2R33GydKX8VRaA33jUoxc5XQKEZUYlw4jfomT4zATxv6RRhdDn1TaGXb8bBdTpjfzZi859RW3xTf0Gu-t98hFssiXT8w5NZr45XY1Nx_fXNCuEuTQmy4ZbuXBWV8eX9oksh8_BHsXAh2_u0_AZLCak50Jk1l3EScMF6QDhk8heK4x0VbYSzLSryauNQwfwz-Osv_MaSocaeSoIQ",
        logoAlt: "Toyota Corporate Logo",
        badge: "GLOBAL AUTOMOTIVE LEADER • UKG WFM & AMS",
        summary:
            "Toyota faced fragmented workforce management operations due to reliance on multiple manual systems, resulting in inefficiencies, suboptimal resource allocation, and delays in payroll processing.",
        scopeTitle: "SCOPE OF ENGAGEMENT",
        scopeDescription:
            "UKG Workforce Management AMS Support – DOT1 implemented a centralized workforce management solution enabling automation, real-time insights, and streamlined operations. The engagement enhanced adoption through redesigned interfaces, improved resource allocation via predictive scheduling, strengthened governance with audit and role-based controls, and ensured accurate, timely, and automated payroll processing.",
        tags: [
            "Centralized UKG WFM",
            "Predictive Scheduling",
            "Role-Based Governance",
            "Automated Payroll Engine",
        ],
    },
];

export const IMPACT_MATRIX_ROWS = [
    {
        id: "erp-stability",
        area: "ERP Landscape Stability",
        painPoint: "Post-migration instability, transaction bottlenecks on One SAP",
        intervention:
            "Proactive RCA, dedicated hypercare, and company code deployment",
        metric: "99.98% System Availability",
        metricColor: "text-corporate-red",
    },
    {
        id: "intl-compliance",
        area: "International Compliance & Rollout",
        painPoint:
            "Multi-plant disconnects, USD to EUR statutory reporting gaps",
        intervention:
            "End-to-end AMS for GTL Phase-II, PEC Vietnam, and CSN plants with automated currency migration",
        metric: "Seamless Global Rollout & Audit-Ready Books",
        metricColor: "text-primary-container",
    },
    {
        id: "workforce-payroll",
        area: "Workforce Scheduling & Payroll",
        painPoint: "Manual attendance logs, shift allocation lags, payroll delays",
        intervention:
            "Centralized UKG WFM deployment with predictive scheduling and role-based governance",
        metric: "100% On-Time Payroll & Optimal Labor Utilization",
        metricColor: "text-corporate-red",
    },
    {
        id: "used-car-lifecycle",
        area: "Secondary Market & Used Car Lifecycle",
        painPoint: "Disjointed paper tracking, slow vehicle turnover",
        intervention: "End-to-end automation of the Used Car Process within SAP",
        metric: "Zero-Lag Asset Re-entry & Full Margin Visibility",
        metricColor: "text-primary-container",
    },
];

export const BROCHURE_INFO = {
    eyebrow: "ANDERSEN CONSULTING MEMBER FIRM",
    title: "DOT1 Member Firm Automotive Practice Brochure",
    description:
        "Gain deep strategic insights into our proven SAP S/4HANA automotive stabilization frameworks, global company code rollouts, and UKG workforce optimization models.",
    pdfPath:
        "/assets/pdf/DOT1_Member firm of Andersen Consulting_Automobile Brochure.pdf",
    ctaLabel: "Download Automobile Brochure",
};