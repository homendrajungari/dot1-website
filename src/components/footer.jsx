import { Link } from "react-router-dom";
import dot1Logo from "../assets/img/footer-dot1-logo.jpg"
import andersenLogo from "../assets/img/footer-anderson-logo.jpg"

const CORE_PRACTICES = [
    {
        icon: "database",
        title: "SAP Solutions & S/4HANA",
        subtitle: "Architecture & Migration",
        path: "/services/sap",
        iconColorClass: "text-corporate-red",
        hoverBorderClass: "hover:border-corporate-red/60",
        colSpanClass: "",
    },
    {
        icon: "badge",
        title: "UKG Services",
        subtitle: "Workforce & HR Advisory",
        path: "/services/ukg",
        iconColorClass: "text-secondary-fixed",
        hoverBorderClass: "hover:border-secondary-fixed/60",
        colSpanClass: "",
    },
    {
        icon: "smart_toy",
        title: "Digital Transformation & AI",
        subtitle: "Cloud & Applied Intelligence",
        path: "/services/digital-transformation",
        iconColorClass: "text-corporate-red",
        hoverBorderClass: "hover:border-corporate-red/60",
        colSpanClass: "",
    },
    {
        icon: "insights",
        title: "Management Consulting",
        subtitle: "Strategy, Risk & Governance",
        path: "/services/management-consulting",
        iconColorClass: "text-secondary-fixed",
        hoverBorderClass: "hover:border-secondary-fixed/60",
        colSpanClass: "",
    },
    {
        icon: "widgets",
        title: "Enterprise Product Suite",
        subtitle: "Proprietary Digital Assets",
        path: "/services/product-suite",
        iconColorClass: "text-primary-fixed",
        hoverBorderClass: "hover:border-primary-fixed/60",
        colSpanClass: "col-span-2 sm:col-span-1",
    },
];

const OFFICE_LOCATIONS = [
    {
        id: "mumbai",
        tagLabel: "Global Headquarters",
        tagIcon: "domain",
        region: "WEST",
        city: "MUMBAI",
        status: "Operational",
        address:
            "Office No. 901 to 905, 9th Floor, ACCORD CLASSIC Station Road, Goregaon (East), Mumbai – 400 063.",
        mapsUrl:
            "https://maps.google.com/?q=Office+No.+901+to+905,+9th+Floor,+ACCORD+CLASSIC+Station+Road,+Goregaon+(East),+Mumbai+400063",
        accentBarClass: "bg-corporate-red",
        hoverBorderClass: "hover:border-corporate-red/60",
        pinColorClass: "text-corporate-red",
    },
    {
        id: "bangalore",
        tagLabel: "Technology & Innovation Hub",
        tagIcon: "code",
        region: "SOUTH",
        city: "BANGALORE",
        status: "Active Delivery",
        address:
            "Unit No- TF -1317, Tower - A, 3rd Floor, Ardente Office One, Hoodi Circle, Bangalore - 560048.",
        mapsUrl:
            "https://maps.google.com/?q=Unit+No-+TF+-1317,+Tower+-+A,+3rd+Floor,+Ardente+Office+One,+Hoodi+Circle,+Bangalore+560048",
        accentBarClass: "bg-secondary-fixed",
        hoverBorderClass: "hover:border-secondary-fixed/60",
        pinColorClass: "text-secondary-fixed",
    },
    {
        id: "delhi",
        tagLabel: "Northern Regional Office",
        tagIcon: "account_balance",
        region: "NORTH",
        city: "DELHI",
        status: "Active Delivery",
        address: "3rd floor Mahalaxmi Plaza, VC-2 Sector 3 Vaishali, Ghaziabad- 201010.",
        mapsUrl:
            "https://maps.google.com/?q=3rd+floor+Mahalaxmi+Plaza,+VC-2+Sector+3+Vaishali,+Ghaziabad+201010",
        accentBarClass: "bg-primary-fixed",
        hoverBorderClass: "hover:border-primary-fixed/60",
        pinColorClass: "text-primary-fixed",
    },
];

function LinkedInIcon() {
    return (
        <svg aria-hidden="true" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg aria-hidden="true" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg aria-hidden="true" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
    );
}

const SOCIAL_LINKS = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/dot1-solutions-pvt-ltd-/",
        Icon: LinkedInIcon,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/dot1solutions",
        Icon: InstagramIcon,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/share/1B7xkYyvwK/",
        Icon: FacebookIcon,
    },
];

function CorePracticeCard({ icon, title, subtitle, path, iconColorClass, hoverBorderClass, colSpanClass }) {
    return (
        <Link
            to={path}
            className={`group bg-primary-container/40 hover:bg-primary-container/80 border border-white/10 ${hoverBorderClass} rounded-lg p-3.5 transition-all duration-200 flex flex-col justify-between ${colSpanClass}`}
        >
            <div className="flex items-center justify-between mb-2">
                <span className={`material-symbols-outlined text-[18px] ${iconColorClass}`}>{icon}</span>
                <span className="material-symbols-outlined text-[14px] text-white/40 group-hover:text-white transition-transform group-hover:translate-x-0.5">
                    arrow_forward
                </span>
            </div>
            <span className="text-sm font-medium text-white group-hover:text-primary-fixed transition-colors">
                {title}
            </span>
            <span className="text-[11px] text-on-primary-container mt-1">{subtitle}</span>
        </Link>
    );
}

function OfficeLocationCard({ location }) {
    const { tagLabel, tagIcon, region, city, status, address, mapsUrl, accentBarClass, hoverBorderClass, pinColorClass } =
        location;

    return (
        <div
            className={`group bg-primary-container/60 hover:bg-primary-container/90 border border-white/10 ${hoverBorderClass} rounded-xl p-6 transition-all duration-300 shadow-lg flex flex-col justify-between relative overflow-hidden`}
        >
            <div className={`absolute top-0 left-0 w-1 h-full ${accentBarClass}`} />
            <div>
                <div className="flex items-center justify-between mb-3">
                    <span className="font-label-md text-xs font-bold uppercase tracking-wider text-secondary-fixed flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">{tagIcon}</span>
                        {tagLabel}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono">{region}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                    <h4 className="font-headline-lg-mobile text-xl font-bold text-white">{city}</h4>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {status}
                    </span>
                </div>
                <p className="font-body-md text-sm text-on-primary-container leading-relaxed mb-6">{address}</p>
            </div>

            <a href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-label-md font-semibold text-white hover:text-secondary-fixed transition-colors pt-3 border-t border-white/10 group-hover:border-white/20"
            >
                <span className={`material-symbols-outlined text-[18px] ${pinColorClass}`}>location_on</span>
                <span>View on Google Maps</span>
                <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-1">
                    arrow_outward
                </span>
            </a>
        </div >
    );
}

export default function Footer() {
    return (
        <footer
            aria-labelledby="footer-heading"
            className="w-full bg-deep-navy text-on-primary relative overflow-hidden border-t-4 border-corporate-red"
        >
            <h2 className="sr-only" id="footer-heading">
                DOT1 Solutions Corporate Footer
            </h2>

            {/* Decorative background layers */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#d8e2ff_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute -right-32 -top-32 w-80 h-80 rounded-full bg-corporate-red/15 blur-3xl pointer-events-none" />
            <div className="absolute -left-32 bottom-0 w-80 h-80 rounded-full bg-primary-fixed/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-container-max mx-auto px-6 sm:px-10 lg:px-margin-desktop pt-12 pb-10">
                {/* 1. Top Brand Bar & Global Affiliation */}
                <div className="pb-8 border-b border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">

                        <Link to="/"
                            className="group flex items-center gap-4 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded-lg p-1 transition-transform"
                        >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-white p-1.5 flex items-center justify-center shadow-lg border border-white/20 shrink-0">
                                <img
                                    alt="DOT1 Solutions Emblem"
                                    className="w-full h-full object-contain"
                                    src={dot1Logo}
                                />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="font-headline-lg-mobile text-2xl sm:text-headline-lg font-bold tracking-tight text-white group-hover:text-primary-fixed transition-colors">
                                    DOT1 SOLUTIONS
                                </span>
                                <span className="font-label-sm text-label-sm text-secondary-fixed font-semibold tracking-widest uppercase">
                                    Advise. Deliver. Optimize.
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Quick Enterprise Inquiry & Andersen Consulting Affiliation */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">

                        <a href="mailto:info@dot1.in"
                            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white transition-all shadow-sm"
                        >
                            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">alternate_email</span>
                            <span className="font-medium">Enterprise Inquiries:</span>
                            <span className="text-secondary-fixed font-semibold hover:underline">info@dot1.in</span>
                        </a>
                        <div className="flex flex-wrap justify-center items-center gap-3 bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-lg px-4 py-2 shadow-inner">
                            <span className="font-label-sm text-[11px] uppercase tracking-wider text-on-primary-container/90 font-medium whitespace-nowrap">
                                Global Strategic Member
                            </span>
                            <div className="h-5 w-px bg-white/20 hidden lg:block" />
                            <div className="h-8 max-w-[200px] sm:max-w-[240px] bg-white rounded px-2 py-0.5 flex items-center shadow-sm shrink-0">
                                <img
                                    alt="A member of Andersen Consulting"
                                    className="w-full h-full object-contain object-left"
                                    src={andersenLogo}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Core Practices & Flagship Services Navigation */}
                <div className="py-8 border-b border-white/10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-secondary-fixed" />
                            <span className="font-label-md text-xs font-bold uppercase tracking-wider text-secondary-fixed">
                                Core Practices &amp; Flagship Capabilities
                            </span>
                        </div>
                        <span className="text-xs text-on-primary-container font-mono hidden md:inline-block">
                            Enterprise Consulting &amp; Technology Delivery
                        </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {CORE_PRACTICES.map((practice) => (
                            <CorePracticeCard key={practice.title} {...practice} />
                        ))}
                    </div>
                </div>

                {/* 3. Key Office Locations & Live Delivery Hub Status */}
                <div className="py-10 border-b border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                        <div>
                            <span className="font-label-sm text-label-sm text-secondary-fixed font-semibold uppercase tracking-wider flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-corporate-red" />
                                Presence in India
                            </span>
                            <h3 className="font-headline-lg text-2xl sm:text-headline-lg font-bold text-white tracking-tight mt-1">
                                Our Key Office Locations
                            </h3>
                        </div>
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs text-white/90">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                            </span>
                            <span className="font-mono text-[11px] text-on-primary-container">
                                Global Delivery Hubs: All Systems Operational (IST UTC+5:30)
                            </span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {OFFICE_LOCATIONS.map((location) => (
                            <OfficeLocationCard key={location.id} location={location} />
                        ))}
                    </div>
                </div>

                {/* 4. Grievance Redressal Officer Statutory Notice */}
                <div className="py-8 border-b border-white/10">
                    <div className="bg-primary-container/40 rounded-xl p-5 sm:p-6 border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div className="flex items-start gap-3.5 max-w-xl">
                            <div className="w-10 h-10 rounded-lg bg-corporate-red/20 border border-corporate-red/40 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                                <span className="material-symbols-outlined text-[22px]">gavel</span>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-label-md text-sm font-bold text-white tracking-wide">Sujeet Kulkarni</span>
                                    <span className="text-xs px-2 py-0.5 rounded bg-secondary-fixed/20 text-secondary-fixed font-medium">
                                        Grievance Redressal Officer
                                    </span>
                                </div>
                                <p className="font-body-md text-xs text-on-primary-container mt-1 leading-relaxed">
                                    <span className="font-semibold text-white/90">Registered Office:</span> Office No. 901 to 905, 9th
                                    Floor, ACCORD CLASSIC Station Road, Goregaon (East), Mumbai – 400 063.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6 text-xs text-on-primary-container w-full lg:w-auto shrink-0">

                            <a href="mailto:sujeet.kulkarni@dot1.in"
                                className="flex items-center gap-2 text-white hover:text-secondary-fixed transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded border border-white/10"
                            >
                                <span className="material-symbols-outlined text-[16px] text-secondary-fixed">mail</span>
                                <span>sujeet.kulkarni@dot1.in</span>
                            </a>

                            <a href="tel:+919867756246"
                                className="flex items-center gap-2 text-white hover:text-secondary-fixed transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded border border-white/10"
                            >
                                <span className="material-symbols-outlined text-[16px] text-secondary-fixed">call</span>
                                <span>
                                    +91 98677 56246 <span className="text-white/60 font-normal">(Mon–Fri, 9 AM – 6 PM)</span>
                                </span>
                            </a>
                        </div>
                    </div >
                </div >

                {/* 5. Bottom Legal Bar: Copyright, Social Handles & Legal Links */}
                < div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left" >
                    <div className="text-xs text-on-primary-container">
                        © 2025 DOT1 Solutions Private Limited. | All Rights Reserved.
                    </div>

                    <div className="flex items-center gap-3">
                        {SOCIAL_LINKS.map(({ label, href, Icon }) => (

                            <a key={label}
                                aria-label={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-corporate-red border border-white/10 hover:border-corporate-red flex items-center justify-center text-white hover:text-white transition-all duration-200 shadow-sm"
                            >
                                <Icon />
                            </a>
                        ))
                        }
                    </div >

                    <div className="flex items-center gap-3 text-xs text-on-primary-container">
                        <Link to="/terms" className="hover:text-white hover:underline transition-colors">
                            Terms &amp; Conditions
                        </Link>
                        <span className="text-white/30">|</span>
                        <Link to="/privacy" className="hover:text-white hover:underline transition-colors">
                            Privacy Statement
                        </Link>
                    </div>
                </div >
            </div >
        </footer >
    );
}