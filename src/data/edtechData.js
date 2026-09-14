import edtech from "../assets/img/edtech-hero.jpeg";
import k12 from "../assets/img/Edtech/k12.jfif";
import lead from "../assets/img/Edtech/Lead School.png";

export const topBarData = {
    breadcrumb: {
        parent: "Industries",
        parentHref: "/industries",
        current: "Ed Tech & Digital-Native Learning",
    },
    certBadge: "Certified SAP Gold Partner",
    memberBadge: "Andersen Consulting Member Firm",
};

export const heroData = {
    eyebrow: "ED TECH & DIGITAL-NATIVE CAMPUS ARCHITECTURE",
    headingLine1: "Scaling Next-Gen",
    headingLine2: "Education Technology",
    paragraphPre:
        "We help education technology businesses scale and optimize their operations using ",
    paragraphStrong:
        "SAP solutions tailored for fast-growing, technology-driven organizations",
    paragraphPost:
        ". From automating core processes to integrating data across platforms, we enable these companies to maintain agility while ensuring operational efficiency and accuracy.",
    paragraphSecondary:
        "Beyond implementation, we provide strategic consulting, change management, and continuous support to align technology with business objectives. By leveraging SAP, Ed Tech companies can enhance customer experiences, accelerate innovation, and unlock data-driven insights that fuel growth in a competitive digital landscape.",
    stats: [
        { value: "100K+", label: "Students Supported", colorClass: "text-white" },
        { value: "100%", label: "Curriculum Traced", colorClass: "text-amber-400" },
        { value: "Real-Time", label: "Campus Financials", colorClass: "text-sky-400" },
    ],
    image: {
        src: edtech,
        alt: "Ultra-high-definition enterprise education technology command center with cloud network operations and real-time student analytics",
    },
    telemetryBadge: {
        title: "EdTech Cloud Telemetry",
        liveLabel: "Live Sync",
        metrics: [
            {
                label: "SAP BTP Integration",
                value: "Unified Cost & Sales",
                valueClass: "font-bold text-white text-sm",
            },
            {
                label: "Pedagogy Tracking",
                value: "360° Stakeholder App",
                valueClass: "font-bold text-amber-300 text-sm",
            },
        ],
    },
};

export const pillarsHeading = {
    eyebrow: "PRACTICE CAPABILITIES & METHODOLOGY",
    title: "Holistic Digital Transformation for Ed Tech Enterprises",
    description:
        "Bridging brick-and-click school operations, digital curriculum supply chains, and enterprise cloud ERP into a unified, high-efficiency backbone.",
};

export const pillarsData = [
    {
        icon: "school",
        iconWrapClass:
            "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
        title: "Brick & Click Campus Modernization",
        description:
            "Unifying physical school campuses with digital learning platforms. Real-time school-level transparency across student enrollments, inventory, and automated billing.",
        features: [
            "Centralized Admissions & Fee Ledger",
            "School-Level P&L & Receivables",
            "Statutory Multi-Entity Compliance",
        ],
    },
    {
        icon: "menu_book",
        iconWrapClass:
            "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
        title: "Curriculum Supply Chain & Inventory",
        description:
            "Automating the distribution of educational content, physical textbooks, and digital learning kits directly from publishers to students and affiliated institutions.",
        features: [
            "Demand-Based Material Planning (MRP)",
            "BTP Custom Vendor Portal Integration",
            "Order Management System (OMS) Sync",
        ],
    },
    {
        icon: "family_restroom",
        iconWrapClass:
            "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
        title: "Multi-Stakeholder Mobile Pedagogy",
        description:
            "Delivering intuitive mobile applications connected directly to SAP ERP for school management, teachers, parents, and students to track learning outcomes.",
        features: [
            "Real-Time Academic Progress Telemetry",
            "Teacher Scheduling & Classroom Logs",
            "Parent Communication & Digital Fee Pay",
        ],
    },
];

export const clientsHeading = {
    eyebrow: "PROVEN TRACK RECORD • UNICORN CASE STUDIES",
    title: "Our Flagship Ed Tech Clients",
    description:
        "Scalable enterprise deployments delivering high ROI across India's leading education technology unicorns and integrated school networks.",
    badge: "Production SAP Deployments",
};

export const clientsData = [
    {
        id: "k12",
        logo: k12,
        logoAlt: "K12 Techno Services",
        badgeLabel: "Indian Unicorn",
        badgeClass: "bg-edtech-navy-850",
        subBadge: "Brick & Click Model",
        name: "K12 (Education Technology Unicorn, India)",
        description:
            "A rapidly growing Indian unicorn in the education technology sector, K12 operates its own schools and colleges, supplying the entire curriculum directly to students. This emerging line of business falls under the Media, Entertainment, and Sports IBU in the SAP ecosystem, but functions like a brick-and-click enterprise.",
        scopeIcon: "architecture",
        scopeTitle: "SAP S/4HANA Public Cloud Implementation & Digital Workflow",
        scopeDescription:
            "Implemented Finance, Controlling, Materials Management, and Sales & Distribution modules integrated with a custom vendor portal and Order Management System via BTP. Enabled real-time school-level visibility of financials, inventory, and receivables/payables. Delivered standardized processes, demand-based planning, and a unified cost-sales-cash view while optimizing SAP licenses and reducing IT and operational costs.",
    },
    {
        id: "lead",
        logo: lead,
        logoAlt: "LEAD School",
        badgeLabel: "EdTech Unicorn",
        badgeClass: "bg-emerald-700",
        subBadge: "Integrated School System",
        name: "LEAD School",
        description:
            "LEAD School is an EdTech unicorn engaging with all stakeholders in the holistic learning process—schools (management), teachers, parents, and students—through a unique pedagogy that tracks real and tangible progress.",
        scopeIcon: "devices",
        scopeTitle: "SAP S/4 HANA Implementation and Mobile Solution",
        scopeDescription:
            "DOT1 implemented SAP S/4 HANA to consolidate key business data including admissions, scheduling, and finance. Additionally, a mobile solution was deployed to provide students and faculty with immediate access to academic and administrative services, enabling real-time tracking and streamlined operations across the learning ecosystem.",
    },
];

export const impactMatrixData = {
    eyebrow: "ADVISE • DELIVER • OPTIMIZE",
    title: "EdTech Modernization Impact Matrix",
    description:
        "How DOT1 resolves fragmented school networks into high-performing, data-driven academic enterprises.",
    columns: [
        "Functional Area",
        "Legacy EdTech Pain Point",
        "DOT1 SAP Intervention",
        "Verified Business Metric",
    ],
    rows: [
        {
            area: "Campus Finance & P&L",
            painPoint:
                "Disparate school branches with delayed month-end consolidation and manual ledgers.",
            intervention:
                "SAP S/4HANA Finance & Controlling with real-time branch visibility.",
            metric: "100% Real-Time School Financials",
        },
        {
            area: "Curriculum & Book Kits",
            painPoint:
                "Stockouts, inaccurate demand forecasts, and disconnected warehouse portals.",
            intervention:
                "SAP BTP Custom Vendor Portal & integrated Order Management System (OMS).",
            metric: "Demand-Based Material Planning (MRP)",
        },
        {
            area: "Pedagogy & Admissions",
            painPoint:
                "Isolated parent portals, paper-based tracking, and fragmented student records.",
            intervention:
                "Dedicated mobile solution for students, faculty, and school management.",
            metric: "360° Real-Time Stakeholder Sync",
        },
        {
            area: "IT Infrastructure & TCO",
            painPoint:
                "Excessive on-prem licensing costs and unoptimized cloud resource consumption.",
            intervention:
                "SAP S/4HANA Public Cloud deployment with license tier optimization.",
            metric: "Significant TCO & IT Cost Reduction",
        },
    ],
};

export const brochureBannerData = {
    tagLabel: "Andersen Consulting Member Firm Collateral",
    title: "DOT1 Member Firm EdTech Practice Brochure",
    description:
        "Gain deep strategic insights into our proven SAP S/4HANA cloud migration frameworks, BTP vendor integration architecture, and mobile learning solutions for education technology unicorns.",
    pdfPath:
        "/assets/pdfs/DOT1_Member firm of Andersen Consulting_Edtech Brochure.pdf",
    ctaLabel: "Download EdTech Brochure",
};