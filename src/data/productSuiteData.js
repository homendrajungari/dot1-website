export const CATEGORY_SWITCH = [
    {
        id: "media-verse",
        accentColor: "bg-corporate-red",
        hoverBorder: "hover:border-corporate-red",
        hoverIcon: "group-hover:text-corporate-red",
        title: "SAP-Integrated Media Verse",
        subtitle: "Ad Craft, SD Craft, Layout-X",
    },
    {
        id: "conkraft",
        accentColor: "bg-deep-navy",
        hoverBorder: "hover:border-deep-navy",
        hoverIcon: "group-hover:text-deep-navy",
        title: "UKG - ConKraft",
        subtitle: "Contract Workforce Governance",
    },
];

export const MEDIA_PILLARS = [
    {
        icon: "payments",
        title: "Cross-Channel Revenue",
        description:
            "Unify and execute revenue strategies across complex omnichannel prints, digital banner networks, programmatic, and broadcast slots in real-time.",
    },
    {
        icon: "monitoring",
        title: "Dynamic Yield Optimization",
        description:
            "Algorithmic dynamic pricing models and unsold inventory optimization ensure yield maximization and inventory fill rates without margin dilution.",
    },
    {
        icon: "hub",
        title: "Unified Ecosystem",
        description:
            "Seamless convergence of technical ad operations, editorial circulation, and S/4HANA financial ledgers eliminating legacy operational silos.",
    },
];

export const PRODUCT_MODULES = [
    {
        id: "ad-craft",
        moduleLabel: "Module 01",
        icon: "campaign",
        accent: "corporate-red",
        title: "Ad Craft: Ad Lifecycle & Monetization",
        description:
            "Manage ad inventory, quotes, rates, bookings, scheduling, and lifecycle—from sale and production to invoicing. Supports multi-media deals with consolidated invoicing integrated with SAP S/4HANA financials.",
        features: [
            "Consolidated billing engine across Print, Web, Audio, and OTT streams.",
            "Integrated rate-card matrices with real-time agency discount governance.",
            "Native bidirectional sync with SAP General Ledger and Account Receivable.",
        ],
        previewLabel: "Ad Craft • Simplified Booking",
        previewCaption: "Deal Management & Multi-Media Rate Cards",
        modalTitle: "Ad Craft: Simplified Booking",
        target: "Enterprise Publishers",
    },
    {
        id: "sd-craft",
        moduleLabel: "Module 02",
        icon: "local_shipping",
        accent: "primary",
        title: "SD Craft: Subscription & Distribution",
        description:
            "Manage subscriptions, circulation, billing, and revenue recognition for newspapers and periodicals. Plan customer and product assignments, optimize quantity for issues, and streamline sales and distribution.",
        features: [
            "Automated periodical circulation route tracking & dealer commission reconciliation.",
            "IFRS-compliant deferred revenue recognition models built-in.",
            "Drop-point quantity optimization minimizing print overruns and unsolds.",
        ],
        previewLabel: "SD Craft • Media Sales & Circulation Master",
        previewCaption: "Circulation, Institutional Sales & Agency Governance",
        modalTitle: "SD Craft: Agency Master & Subscription Distribution Interface",
        target: "Periodicals & Press",
    },
];

export const CONKRAFT_CAPABILITIES = [
    {
        icon: "badge",
        title: "Onboarding to Exit",
        description:
            "Digitally orchestrated contractor journeys from initial background verification to asset reclamation and exit sign-offs.",
    },
    {
        icon: "verified_user",
        title: "Full Audit-Logging",
        description:
            "Immutable trace logs for statutory labor compliance, contractual milestones, and internal security protocol verifications.",
    },
    {
        icon: "tune",
        title: "Low-Code Workflows",
        description:
            "Easily configurable approval hierarchies tailored to union constraints, plant requirements, and plant gate management.",
    },
    {
        icon: "notifications_active",
        title: "Smart Expiry Alerts",
        description:
            "Proactive automated triggers for gate pass expirations, insurance renewals, medical clearances, and regulatory breach risks.",
    },
];

export const COMPARISON_ROWS = [
    {
        capability: "ERP Integration",
        legacy: "Batch scripts & custom brittle middleware",
        dot1: "Native real-time integration with SAP S/4HANA & UKG",
    },
    {
        capability: "Revenue Recognition",
        legacy: "Manual month-end spreadsheet recalculation",
        dot1: "Automated IFRS-15 milestone event ledger postings",
    },
    {
        capability: "Workforce Compliance",
        legacy: "Post-incident audit reviews & manual gate logs",
        dot1: "Predictive pass deactivation & continuous audit trails",
    },
    {
        capability: "Deployment Agility",
        legacy: "Rigid 12-month upgrade cycles",
        dot1: "Modular microservices with low-code workflow engine",
    },
];