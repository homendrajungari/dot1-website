// src/data/leadershipData.js
// All content for the Leadership page. Kept separate from components so
// section components stay purely presentational (data-driven).

import sanjayImage from "../assets/img/Sanjay Hiranandani.jfif";
import sujeetImage from "../assets/img/Sujeet Kulkarni.jpg";
import ankurImage from "../assets/img/ankur_sugha.jpeg";
import malaImage from "../assets/img/MALA MA'AM PHOTO FINAL.jpg";
import chaitanyaImage from "../assets/img/Chaitanya Sir PHOTO FINAL.jpg";
import alokImage from "../assets/img/Alok Singhal-PHOTO FINAL.jpg";
import manishImage from "../assets/img/manish_lopes.jpg";

export const EXEC_METRICS = [
    { value: "35+ Years", label: "Leadership Track Record", accent: "primary" },
    { value: "7 Global", label: "Practice Disciplines", accent: "corporate-red" },
    { value: "100%", label: "Hands-On Partner Delivery", accent: "primary" },
    { value: "20M+ / 200k+", label: "Citizens & Workers Impacted", accent: "primary", small: true },
];

export const FILTER_TABS = [
    { id: "all", label: "All Leaders (7)" },
    { id: "executive", label: "Executive Board & Managing Directors" },
    { id: "practice", label: "Practice Heads & Domain Specialists" },
];

export const LEADERS = [
    {
        id: "sanjay-hiranandani",
        name: "Sanjay Hiranandani",
        title: "Chairman & Managing Director, Andersen Consulting in India | Founder, DOT1",
        category: "executive",
        imageSrc: sanjayImage,
        imageAlt:
            "Sanjay Hiranandani - Chairman & Managing Director, Andersen Consulting in India | Founder, DOT1",
        badgeEyebrow: "Founding Leadership",
        badgeLabel: "DOT1 • Andersen Member Firm",
        badgeIcon: "workspace_premium",
        imageOrder: "left",
        linkedin: "https://www.linkedin.com/in/sanjay-hiranandani-83585317/",
        credentials: [
            "35+ Years Experience",
            "Former Siemens & SAP Leadership",
            "Asia-Pacific Media Pioneer",
        ],
        quote:
            "Customer centricity is at the core of our ethos. The leap of faith a customer places in a business must quickly be converted to trust.",
        bio: [
            "With over 35 years of senior leadership experience at multibillion-dollar technology powerhouses including Siemens and SAP, Sanjay has spearheaded transformative enterprise initiatives across the Asia-Pacific region. As a seasoned entrepreneur and startup founder, he has been instrumental in architecting large-scale public and private infrastructure programs.",
            "His career achievements include orchestrating the historic Mumbai Municipal Council citizen portal, deploying SAP to impact more than 20 million citizens, and engineering automated retail replenishment architectures across 800+ KFC and Pizza Hut stores across India.",
        ],
        domainFocus: "Enterprise Governance • SAP Architectures • Public Sector Transformation",
        committee: "Executive Committee",
    },
    {
        id: "sujeet-kulkarni",
        name: "Sujeet Kulkarni",
        title: "Chief Executive Officer & Managing Director, Andersen Consulting in India | Founder, DOT1",
        category: "executive",
        imageSrc: sujeetImage,
        imageAlt:
            "Sujeet Kulkarni - Chief Executive Officer & Managing Director, Andersen Consulting in India | Founder, DOT1",
        badgeEyebrow: "Executive Management",
        badgeLabel: "P&L • Global Operations",
        badgeIcon: "corporate_fare",
        imageOrder: "right",
        linkedin: "https://www.linkedin.com/in/sujeet-kulkarni-4415536/",
        credentials: ["P&L Architecture", "Global Go-To-Market Leader", "People Transformation"],
        quote: "Harnessing the potential of people is the most important ingredient of the services business.",
        bio: [
            "Sujeet brings comprehensive executive expertise built over decades at SAP and Siemens, where he directed enterprise practice operations and go-to-market strategies. He holds complete P&L responsibility for Andersen Consulting in India and DOT1, steering topline acceleration alongside disciplined bottom-line margin optimization.",
            "A strong proponent of balancing operational revenue execution with institutional capability building, Sujeet fosters high-impact client partnerships and leads strategic initiatives to equip modern enterprises with resilient, future-ready workforce and technology ecosystems.",
        ],
        domainFocus: "Strategic Consulting • Operational Resilience • International Expansion",
        committee: "Executive Committee",
    },
    {
        id: "ankur-sugha",
        name: "Ankur Sugha",
        title: "Chief Operating Officer & Managing Director, Andersen Consulting in India",
        category: "executive",
        imageSrc:
            ankurImage,
        imageAlt: "Ankur Sugha - Chief Operating Officer & Managing Director, Andersen Consulting in India",
        badgeEyebrow: "Operational Mastery",
        badgeLabel: "Solutions • ERP Architecture",
        badgeIcon: "account_tree",
        imageOrder: "left",
        linkedin: "https://www.linkedin.com/in/ankur-sugha-291bb45/",
        credentials: ["25+ Years Consulting", "GST Invoicing Architect", "Solution Architecture"],
        quote: "Quality delivery is vital for unlocking new opportunities. We champion a mindset of never switching off.",
        bio: [
            "Ankur commands 25+ years of extensive experience delivering enterprise-grade IT transformation for marquee global institutions. An authorized SAP learning faculty member with an unblemished 100% student certification pass rate, he combines deep technical precision with strategic operational rigor.",
            "He notably orchestrated complex ERP compliance solutions aligning leading media houses with landmark Indian Supreme Court mandates. In addition, Ankur served as principal architect for proprietary GST e-invoicing and e-way bill bolt-on products, optimizing fiscal transparency across nationwide corporate environments.",
        ],
        domainFocus: "Statutory Compliance ERP • Financial Bolt-ons • Delivery Governance",
        committee: "Executive Committee",
    },
    {
        id: "mala-lentin",
        name: "Mala Lentin",
        title: "Associate Director & Media Domain Practice Head, DOT1 Solutions",
        category: "practice",
        imageSrc:
            malaImage,
        imageAlt:
            "Executive corporate studio portrait of Mala Lentin, Associate Director and Media Domain Practice Head at DOT1 Solutions.",
        badgeEyebrow: "Practice Leadership",
        badgeLabel: "Media & Process Governance",
        badgeIcon: "hub",
        imageOrder: "right",
        linkedin: "https://www.linkedin.com/in/mala-lentin-4169639/",
        credentials: ["Media Domain Authority", "Siemens & L&T Alum", "Client Engagement Champion"],
        quote: "What we promise, we deliver. Real transformation balances execution excellence with human empathy.",
        bio: [
            "Recognized as a premier Subject Matter Expert across Media & Entertainment business architecture, Mala boasts an illustrious track record spanning Siemens and Larsen & Toubro (L&T). She specializes in streamlining multi-dimensional publishing processes, revenue operations, and customer fulfillment models.",
            "Her client-centric advisory models ensure enterprises achieve measurable returns on technology investments. Mala champions quality-led consulting governance, driving DOT1's reputation as a benchmark partner for organizational integrity and delivery reliability.",
        ],
        domainFocus: "Media Lifecycle Management • Business Process Re-engineering",
        committee: "Practice Directorate",
    },
    {
        id: "chaitanya-wagle",
        name: "Chaitanya Wagle",
        title: "Managing Partner & Head of Solution and Delivery Excellence, DOT1 Solutions",
        category: "practice",
        imageSrc:
            chaitanyaImage,
        imageAlt:
            "Executive corporate studio portrait of Chaitanya Wagle, Managing Partner and Head of Solution and Delivery Excellence at DOT1 Solutions.",
        badgeEyebrow: "Delivery Excellence",
        badgeLabel: "Supply Chain CoE Head",
        badgeIcon: "precision_manufacturing",
        imageOrder: "left",
        linkedin: "https://www.linkedin.com/in/chaitanya-wagle-43a0301/",
        credentials: ["37+ Years Experience", "Former CIO Kirloskar Brothers", "Supply Chain CoE Head"],
        quote: "Operational precision, continuous learning, and aligning technology with real-world business outcomes.",
        bio: [
            "Chaitanya possesses 37+ years of authoritative experience spanning mechanical engineering, executive business management, and enterprise digital solutions. A credentialed Mechanical Engineer and MBA, he previously served as CIO at Kirloskar Brothers Ltd, alongside senior leadership appointments at Siemens and Bharat Forge.",
            "At DOT1, he heads the Supply Chain Centre of Excellence (CoE), driving end-to-end integration across SAP supply-chain modules and UKG automated workforce planning architectures to create frictionless manufacturing and distribution networks.",
        ],
        domainFocus: "Supply Chain CoE • Industry 4.0 Operations • Delivery Excellence",
        committee: "Practice Directorate",
    },
    {
        id: "alok-singhal",
        name: "Alok Singhal",
        title: "Vice-President SAP, DOT1 Solutions",
        category: "practice",
        imageSrc:
            alokImage,
        imageAlt: "Executive corporate studio portrait of Alok Singhal, Vice-President SAP at DOT1 Solutions.",
        badgeEyebrow: "Enterprise Systems",
        badgeLabel: "Vice-President • SAP Practice",
        badgeIcon: "deployed_code",
        imageOrder: "right",
        linkedin: "https://www.linkedin.com/in/alok-singhal-1290b0a2/",
        credentials: ["28 Years Systems Mastery", "Enterprise SAP Architect", "Media & Logistics Specialist"],
        quote:
            "Adding measurable value to live processes, ensuring solutions are both innovative and immediately practical.",
        bio: [
            "With 28 years of rigorous systems architecture pedigree, Alok leads DOT1's SAP practice. He excels at engineering mission-critical ERP landscapes tailored to the idiosyncratic needs of multi-division enterprises across discrete manufacturing, media, and wholesale logistics.",
            "His hands-on architectural experience spans media sales and distribution, high-volume circulation operations, enterprise CRM systems, and integrated supply chain analytics, transforming legacy ERP footprints into agile cloud-enabled powerhouses.",
        ],
        domainFocus: "SAP S/4HANA Private Cloud • Logistics & Distribution Operations",
        committee: "Practice Directorate",
    },
    {
        id: "manish-lopes",
        name: "Manish Lopes",
        title: "General Manager Workforce Solutions (UKG), DOT1 Solutions",
        category: "practice",
        imageSrc:
            manishImage,
        imageAlt:
            "Executive corporate studio portrait of Manish Lopes, General Manager Workforce Solutions UKG at DOT1 Solutions.",
        badgeEyebrow: "Human Capital Practice",
        badgeLabel: "General Manager • UKG Solutions",
        badgeIcon: "badge",
        imageOrder: "left",
        linkedin: "https://www.linkedin.com/in/manish-lopes-1781721b/",
        credentials: ["UKG Practice Leader", "Workforce Operations Specialist", "Media to Tech Pioneer"],
        quote: "Collaboration, empowerment, and skill development are the cornerstones of long-term workforce agility.",
        bio: [
            "Serving as Business Head for UKG (Kronos) Workforce Management Solutions, Manish pioneered the expansion of specialized workforce digital solutions across heavy manufacturing, retail, and healthcare. Having transitioned early roots in media operations into high-growth enterprise workforce tech, he has led key automated scheduling deployments.",
            "His strategic programs have successfully streamlined shift governance, complex union compliance, and automated time-and-attendance tracking across multi-plant industrial footprints, aligning frontline people operations directly with corporate profitability.",
        ],
        domainFocus: "UKG Dimensions / Pro WFM • Plant Rostering • Multi-State Labor Compliance",
        committee: "Practice Directorate",
    },
];

export const GOVERNANCE_PRINCIPLES = [
    {
        icon: "handshake",
        title: "Direct Partner Engagement",
        body: "Client programs are directly steered by Managing Directors and Practice Heads, ensuring seasoned judgment with zero junior delegation.",
        footerLabel: "Principal-Led Steering",
    },
    {
        icon: "hub",
        title: "Institutional Continuity",
        body: "Cross-discipline synchronization linking ERP, WFM, Cloud Infrastructure, and Business Advisory into unified transformation governance.",
        footerLabel: "Integrated Practices",
    },
    {
        icon: "public",
        title: "Global Best Practices & Local Execution",
        body: "Leveraging Andersen Consulting global partner network insights combined with high-touch, hands-on regional delivery.",
        footerLabel: "Worldwide Standards",
    },
];