import {
    PRACTICE_FOCUS_LINKS,
    HERO_TRIAD_METRICS,
    HERO_OVERLAY_BADGES,
} from "../../data/managementConsultingData";

import ManagementConsultingHeroImage from "../../assets/img/managenment-hero.jpeg";

export default function ManagementConsultingHero() {
    return (
        <section className="relative w-full pt-10 pb-20 md:pt-14 md:pb-24 border-b border-surface-container bg-surface-container-lowest">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

                {/* Heading block */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start mb-12">
                    <div className="lg:col-span-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-muted border-l-2 border-corporate-red mb-4">
                            <span className="font-label-sm text-label-sm tracking-wider text-primary font-bold">
                                GLOBAL MANAGEMENT CONSULTING PRACTICE
                            </span>
                        </div>

                        <h1 className="hidden md:block font-headline-xl text-headline-xl text-primary tracking-tight mb-6">
                            Management Consulting &amp; Strategic Advisory
                        </h1>
                        <h1 className="block md:hidden font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight mb-5">
                            Management Consulting &amp; Strategic Advisory
                        </h1>

                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl">
                            At DOT1, our Management Consulting practice helps organizations unlock sustainable growth, elevate performance, and build resilience in a dynamic business landscape. We bring together strategic insight, operational expertise, and digital intelligence to design pathways for transformation — ensuring every decision drives measurable business impact.
                        </p>
                    </div>

                    {/* Triad metric panel */}
                    <div className="lg:col-span-4 bg-surface-muted p-8 border border-outline-variant/30 flex flex-col justify-between">
                        <div className="border-b border-outline-variant/50 pb-4 mb-4">
                            <div className="font-label-sm text-label-sm tracking-widest text-corporate-red uppercase font-semibold mb-1">
                                Guiding Principle
                            </div>
                            <div className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                                Advise • Deliver • Optimize
                            </div>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant leading-normal mb-6">
                            High-velocity strategic alignment grounded in deep domain acumen and disciplined operational execution across global multi-entity ecosystems.
                        </p>
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/30 text-center">
                            {HERO_TRIAD_METRICS.map((metric) => (
                                <div key={metric.label}>
                                    <span className={`block font-headline-lg text-headline-lg font-bold ${metric.color}`}>
                                        {metric.value}
                                    </span>
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">{metric.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick anchor nav */}
                <div className="flex flex-wrap items-center gap-3 pt-6 pb-2 border-t border-outline-variant/20 mb-10">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mr-2">
                        Practice Focus:
                    </span>
                    {PRACTICE_FOCUS_LINKS.map((link) => (

                        <a key={link.href}
                            className="px-4 py-2 bg-surface hover:bg-surface-container text-primary font-label-md text-label-md border border-outline-variant/50 transition-all duration-200"
                            href={link.href}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Executive visual frame */}
                <div className="relative w-full border border-primary/20 shadow-sm overflow-hidden bg-deep-navy">
                    <div className="aspect-4/5 sm:aspect-video md:aspect-21/9 lg:aspect-24/9 w-full relative">
                        <img
                            alt="DOT1 Strategic Advisory Executive Boardroom Session"
                            className="w-full h-full object-cover object-center brightness-95 contrast-105"
                            src={ManagementConsultingHeroImage}
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/70 to-transparent md:via-primary/40" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-3 md:gap-4">
                        <div>
                            <span className="font-label-sm text-label-sm text-secondary-fixed tracking-widest uppercase font-semibold">
                                C-Suite Executive Alignment
                            </span>
                            <h2 className="text-xl sm:text-2xl md:font-headline-lg md:text-headline-lg text-white font-bold tracking-tight mt-1 md:mt-0">
                                Navigating Ambiguity with Precision Strategy
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {HERO_OVERLAY_BADGES.map((badge) => (
                                <span
                                    key={badge.label}
                                    className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-primary/80 backdrop-blur-md border border-white/20 text-white text-[10px] sm:font-label-sm sm:text-label-sm"
                                >
                                    <span className="material-symbols-outlined text-[14px] md:text-[16px] text-secondary-fixed">{badge.icon}</span>
                                    {badge.label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>



            </div>
        </section >
    );
}