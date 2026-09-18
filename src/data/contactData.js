export const DELIVERY_HUBS = [
    {
        code: "MUM",
        city: "Mumbai",
        tag: "HEADQUARTERS & EXECUTIVE MANAGEMENT",
        tagColorClass: "text-corporate-red",
        corridor: "Western Express Corridor",
        address:
            "Office No. 901 to 905, 9th Floor, ACCORD CLASSIC Station Road, Goregaon (East), Mumbai – 400 063",
        isPrimary: true,
        phone: "+91 98677 56246",
        email: "info@dot1.in",
        mapQuery: "DOT1 Solutions Pvt Ltd, Accord Classic, Goregaon East, Mumbai",
        mapUrl:
            "https://maps.google.com/?q=DOT1+Solutions+Pvt+Ltd+Accord+Classic+Goregaon+East+Mumbai",
    },
    {
        code: "BLR",
        city: "Bangalore",
        tag: "TECHNOLOGY & CLOUD INNOVATION CENTER",
        tagColorClass: "text-secondary",
        corridor: "Whitefield Tech Corridor",
        address:
            "Unit No- TF -1317, Tower - A, 3rd Floor, Ardente Office One, Hoodi Circle, Bangalore – 560048",
        isPrimary: false,
        building: "Ardente Office One",
        buildingIcon: "domain",
        mapQuery: "Ardente Office One, Hoodi Circle, Bangalore",
        mapUrl: "https://maps.google.com/?q=Ardente+Office+One+Hoodi+Circle+Bangalore",
    },
    {
        code: "NCR",
        city: "Delhi NCR",
        tag: "STRATEGIC CONSULTING & ADVISORY HUB",
        tagColorClass: "text-on-surface-variant",
        corridor: "Capital Strategic Hub",
        address: "3rd Floor Mahalaxmi Plaza, VC-2 Sector 3 Vaishali, Ghaziabad – 201010",
        isPrimary: false,
        building: "Mahalaxmi Plaza Sector 3",
        buildingIcon: "location_city",
        mapQuery: "Mahalaxmi Plaza, Vaishali, Ghaziabad",
        mapUrl: "https://maps.google.com/?q=Mahalaxmi+Plaza+Vaishali+Ghaziabad",
    },
];

export const QUICK_NAV_ITEMS = [
    { icon: "train", label: "Rapid Transit", detail: "Goregaon Station & WEH Metro" },
    { icon: "flight", label: "Airport Access", detail: "9.2 km to BOM International" },
    { icon: "schedule", label: "Business Hours", detail: "Mon–Fri: 9:30 AM – 6:30 PM IST" },
];

export const LIFECYCLE_STEPS = [
    {
        number: "01",
        duration: "1-2 Weeks",
        durationColorClass: "text-primary",
        title: "Initial Discovery & Architecture Alignment",
        description:
            "Deep-dive stakeholder reviews to quantify target KPIs, current-state application landscapes, and executive strategic objectives.",
    },
    {
        number: "02",
        duration: "2-3 Weeks",
        durationColorClass: "text-primary",
        title: "Diligence & Integration Audit",
        description:
            "Comprehensive code, database, and process inspections across SAP Cloud, UKG Workforce, and enterprise IT ecosystems.",
    },
    {
        number: "03",
        duration: "1-2 Weeks",
        durationColorClass: "text-primary",
        title: "Roadmap & Enterprise Blueprint",
        description:
            "Validation of phased migration milestones, data models, compliance guarantees, and delivery governance models.",
    },
    {
        number: "04",
        duration: "Continuous",
        durationColorClass: "text-corporate-red",
        title: "Program Governance & SLA Execution",
        description:
            "Ongoing production optimization, strict SLA enforcement, change management, and continuous value realization.",
    },
];