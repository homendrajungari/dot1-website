import logo from "../../assets/img/Dot1-logo.png";
import andersenLogo from "../../assets/img/anderson-logo.png";
import leadershipImage from "../../assets/img/about-leadership-team.jpeg";
import { METHODOLOGY_STEPS, TELEMETRY_METRICS } from "../../data/aboutData";

export default function AboutHero() {
    return (
        <section className="w-full pt-12 md:pt-16 pb-16 md:pb-20 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto overflow-x-hidden">
            {/* Top Brand Anchor & Partnership Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant/50 pb-8 mb-12 gap-6">
                <div className="flex items-center gap-3 sm:gap-5 min-w-0 flex-wrap">
                    <img src={logo} alt="DOT1 Solutions Logo" className="h-12 sm:h-14 md:h-16 w-auto object-contain shrink-0" />
                    <div className="h-10 w-px bg-outline-variant/60 hidden sm:block shrink-0" />
                    <div className="min-w-0">
                        <span className="block font-label-md text-label-md text-corporate-red break-words">INSTITUTIONAL BRIEF</span>
                        <span className="block font-body-lg text-body-lg font-bold text-deep-navy break-words">DOT1 Solutions</span>
                    </div>
                </div>

                <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 bg-surface-container-lowest border border-outline-variant/70 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 shadow-sm max-w-full">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant font-medium whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-corporate-red shrink-0" />
                        Member Firm of
                    </span>
                    <img src={andersenLogo} alt="Andersen Consulting" className="h-5 sm:h-6 w-auto object-contain shrink-0" />
                    <span className="hidden sm:inline-block font-label-sm text-label-sm text-outline border-l border-outline-variant/60 pl-3 whitespace-nowrap">
                        Since Feb 2025
                    </span>
                </div>
            </div>

            {/* Main Overview Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-gutter items-start">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col space-y-6 min-w-0">
                    <div className="min-w-0">
                        <div className="inline-block px-3 py-1 mb-4 rounded bg-surface-container-high text-primary-container font-label-md text-label-md tracking-wider break-words">
                            ENTERPRISE TECHNOLOGY & CONSULTING
                        </div>
                        <h1 className="font-headline-xl text-headline-xl text-primary leading-tight font-bold tracking-tight break-words">
                            ABOUT DOT1
                        </h1>
                        <p className="font-headline-lg text-headline-lg text-corporate-red mt-2 font-semibold break-words">
                            Advise. Deliver. Optimize. — An Integrated Business Consulting & Technology Services Firm
                        </p>
                    </div>

                    <div className="space-y-4 text-on-surface font-body-lg text-body-lg leading-relaxed pt-2 min-w-0">
                        <p className="break-words">
                            DOT1 is an integrated business consulting and technology services firm specializing in SAP,
                            UKG/Kronos, and digital solutions. Through our Advise, Deliver, and Optimize portfolios, we help
                            organizations achieve measurable business outcomes through technology-driven transformation.
                            Founded in 2014, DOT1 brings over 30 years of collective industry experience, helping clients
                            achieve strategic transformation, technology enablement, and operational excellence.
                        </p>

                        <div className="my-6 p-4 sm:p-6 rounded-xl bg-surface-muted border-l-4 border-corporate-red shadow-sm min-w-0">
                            <div className="flex items-center gap-2 text-primary-container font-label-md text-label-md mb-2 flex-wrap">
                                <span className="material-symbols-outlined text-corporate-red shrink-0">corporate_fare</span>
                                <span className="break-words">GLOBAL SCALE & CAPABILITIES</span>
                            </div>
                            <p className="text-on-surface font-body-md text-body-md leading-relaxed break-words">
                                As of February 2025, DOT1 Solutions became a Member Firm of Andersen Consulting, thereby
                                allowing us to combine digital transformation and modern enterprise solutions with Andersen
                                Consulting's expertise across seven global service lines — Strategy, Business Transformation,
                                Technology & Platforms, Human Capital, Sustainability, and Cybersecurity.
                            </p>
                        </div>

                        <p className="break-words">
                            This association gives DOT1 access to a worldwide talent pool, cross-industry capabilities, and
                            global best practices — empowering us to deliver global expertise with local execution. It opens
                            doors to shared innovation, international collaboration, and opportunities to create greater
                            value for our clients across regions. We blend business insight, technical expertise, and
                            hands-on execution to help organizations stay situationally ready, continuously improve, and
                            outperform their competition.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4">
                        {METHODOLOGY_STEPS.map((step) => (
                            <div key={step.code} className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 min-w-0">
                                <span className={`font-label-md text-label-md block break-words ${step.labelColor}`}>
                                    {step.code}. {step.label}
                                </span>
                                <span className="font-body-md text-body-md text-deep-navy font-semibold break-words">{step.title}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-5 flex flex-col space-y-6 min-w-0">
                    <div className="relative rounded-xl overflow-hidden border border-outline-variant/60 shadow-lg bg-deep-navy group">
                        <img
                            src={leadershipImage}
                            alt="DOT1 Executive Leadership and Consulting Team in Global Boardroom"
                            className="w-full h-64 sm:h-80 md:h-96 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-deep-navy via-deep-navy/30 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-on-primary min-w-0">
                            <p className="font-label-md text-label-md text-secondary-fixed break-words">Executive Leadership Council</p>
                            <p className="font-body-md text-body-md text-surface font-semibold break-words">
                                High-Touch Engagement Across Global Centers
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {TELEMETRY_METRICS.map((metric) => (
                            <div
                                key={metric.label}
                                className="p-5 rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all min-w-0"
                            >
                                <div className="flex items-center justify-between mb-2 gap-2">
                                    <span className={`${metric.valueClass} break-words min-w-0`}>{metric.value}</span>
                                    <span className={`material-symbols-outlined ${metric.iconColor} shrink-0`}>{metric.icon}</span>
                                </div>
                                <p className="font-label-md text-label-md text-on-surface-variant font-semibold break-words">{metric.label}</p>
                                <p className="font-label-sm text-label-sm text-outline mt-1 break-words">{metric.caption}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}