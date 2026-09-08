// Central data for the Home page's repeated card sections.
// Keeping data separate from markup is a common industry pattern —
// it makes content editable without touching JSX, and each section
// component just maps over its array.

export const STATS = [
    { target: 11, suffix: "+", label: "Years Serving Customers", sublabel: "Cross-continental trust" },
    { target: 175, suffix: "+", label: "Enterprise Customers", sublabel: "From Fortune 500 to regional leaders" },
    { target: 25, suffix: "+", label: "In-House Products", sublabel: "Proprietary bolt-ons & engines" },
    { target: 50, suffix: "+", label: "Service Products", sublabel: "Standardized delivery solutions" },
];

export const PILLARS = [
    {
        icon: "menu_book",
        title: "Deep Domain Knowledge",
        description:
            "In-depth domain fluency across media, manufacturing, retail, pharmaceuticals, logistics, and professional services. We understand industry KPIs from day one.",
    },
    {
        icon: "cable",
        title: "Integration Powerhouse",
        description:
            "Experts in bridging disconnected platforms across Core ERP, Payroll engines, HRMS suites, and external statutory portals with flawless data fidelity.",
    },
    {
        icon: "aspect_ratio",
        title: "Scalable Engagement Models",
        description:
            "Tailored contractual constructs: from turn-key transformation projects to 24/7 long-term global application managed services (AMS) and co-sourcing.",
    },
    {
        icon: "groups",
        title: "People-Centric Approach",
        description:
            "Balancing technological excellence with human experience. Our programs emphasize change management, user adoption, and executive sponsorship.",
    },
];

export const INDUSTRIES = [
    { icon: "flight", label: "Airports & Aviation" },
    { icon: "foundation", label: "Cement & Construction" },
    { icon: "account_balance", label: "Financial Services" },
    { icon: "school", label: "Education & Training" },
    { icon: "business_center", label: "Consulting & Services" },
    { icon: "shopping_cart", label: "FMCG & Consumer" },
    { icon: "restaurant", label: "Food & Beverages" },
    { icon: "memory", label: "IT & Technology" },
    { icon: "local_shipping", label: "Logistics & Freight" },
    { icon: "precision_manufacturing", label: "Manufacturing" },
    { icon: "live_tv", label: "Media & Entertainment" },
    { icon: "oil_barrel", label: "Oil, Gas & Energy" },
    { icon: "medication", label: "Pharma & Life Sciences" },
    { icon: "apartment", label: "Real Estate & Infra" },
    { icon: "storefront", label: "Retail & Omni-Channel" },
    { icon: "more", label: "Learn More" },
];

// 27 global delivery locations for the Leaflet map
export const DELIVERY_LOCATIONS = [
    { name: "Mumbai (Maharashtra)", region: "apac", lat: 19.0760, lng: 72.8777, type: "Core Center of Excellence" },
    { name: "Pune (Maharashtra)", region: "apac", lat: 18.5204, lng: 73.8567, type: "Engineering & Innovation Lab" },
    { name: "Bangalore (Karnataka)", region: "apac", lat: 12.9716, lng: 77.5946, type: "Cloud & AI Delivery Hub" },
    { name: "Delhi (NCT)", region: "apac", lat: 28.7041, lng: 77.1025, type: "Enterprise Advisory Office" },
    { name: "Hyderabad (Telangana)", region: "apac", lat: 17.3850, lng: 78.4867, type: "Technology Center" },
    { name: "Indonesia", region: "apac", lat: -2.5000, lng: 117.9000, type: "Regional Project Node" },
    { name: "Mauritius", region: "africa", lat: -20.2833, lng: 57.5500, type: "Indian Ocean Delivery Node" },
    { name: "Nepal", region: "apac", lat: 28.0000, lng: 84.0000, type: "Regional Implementation" },
    { name: "Philippines", region: "apac", lat: 12.8667, lng: 121.7667, type: "APAC Delivery Support" },
    { name: "Sri Lanka", region: "apac", lat: 7.8667, lng: 80.7667, type: "South Asia Projects" },
    { name: "Vietnam", region: "apac", lat: 14.0500, lng: 108.2667, type: "ASEAN Transformation Hub" },
    { name: "Bangladesh", region: "apac", lat: 23.7000, lng: 90.2167, type: "Supply Chain & ERP Rollouts" },
    { name: "Botswana", region: "africa", lat: -22.3440, lng: 24.6801, type: "Southern Africa Client Node" },
    { name: "Ghana", region: "africa", lat: 7.9550, lng: -1.0318, type: "West Africa Delivery Center" },
    { name: "Malawi", region: "africa", lat: -13.2463, lng: 34.2954, type: "Enterprise SAP Project" },
    { name: "Namibia", region: "africa", lat: -22.9657, lng: 18.4862, type: "Regional Implementation" },
    { name: "Nigeria", region: "africa", lat: 9.0846, lng: 8.6743, type: "West Africa Corporate Hub" },
    { name: "South Africa", region: "africa", lat: -28.4832, lng: 24.6770, type: "Regional Operations Headquarters" },
    { name: "Tanzania", region: "africa", lat: -6.3682, lng: 34.8852, type: "East Africa Deployment" },
    { name: "Uganda", region: "africa", lat: 1.3652, lng: 32.3047, type: "East Africa Delivery Node" },
    { name: "Zambia", region: "africa", lat: -13.1519, lng: 27.8525, type: "Mining & Infrastructure ERP" },
    { name: "Zimbabwe", region: "africa", lat: -19.0133, lng: 29.1467, type: "Regional Project Center" },
    { name: "Los Angeles, USA", region: "americas", lat: 34.0500, lng: -118.2400, type: "North America Client Hub" },
    { name: "Doha, Qatar", region: "emea", lat: 25.2800, lng: 51.5300, type: "Middle East Transformation Hub" },
    { name: "London, UK", region: "emea", lat: 51.5100, lng: -0.1300, type: "European Strategic Advisory" },
    { name: "Toronto, Canada", region: "americas", lat: 43.6500, lng: -79.3800, type: "North America Cloud Delivery" },
    { name: "Costa Rica", region: "americas", lat: 10.0000, lng: -84.0000, type: "LATAM Delivery Support" },
];

export const CONTINENT_FILTERS = [
    { key: "all", label: "All (27)", flyTo: [20, 15], zoom: 2 },
    { key: "apac", label: "India & APAC (11)", flyTo: [15, 85], zoom: 3 },
    { key: "africa", label: "Africa (10)", flyTo: [-5, 25], zoom: 3 },
    { key: "americas", label: "Americas (3)", flyTo: [25, -95], zoom: 3 },
    { key: "emea", label: "EMEA (3)", flyTo: [38, 20], zoom: 3 },
];