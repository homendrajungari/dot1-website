import { TELEMETRY_STATS, NARRATIVE_CARDS } from "../../data/mediaEntertainmentData";
import media_hero from "../../assets/img/media-hero.jpeg";

export default function MediaHeroSection() {
    return (
        <section className="relative w-full border-b border-outline-variant/60 bg-linear-to-b from-white via-surface to-surface-container-low/40 pt-10 pb-16 lg:pt-16 lg:pb-24">
            <div className="max-w-container-max mx-auto px-6 md:px-12 lg:px-margin-desktop">
                {/* Eyebrow Tag */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-container border border-outline-variant/80 mb-6">
                    <span className="w-2 h-2 rounded-full bg-corporate-red" />
                    <span className="font-label-md text-label-md tracking-wider text-corporate-red font-bold">
                        INDUSTRY PRACTICE | OVER 25 YEARS OF MEDIA DOMAIN EXPERTISE
                    </span>
                </div>

                {/* Master Headline */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
                    <div className="max-w-3xl">
                        <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-display-lg text-primary tracking-tight font-extrabold uppercase mb-4">
                            MEDIA &amp; ENTERTAINMENT
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                            Modernizing editorial operations, cross-platform monetization, and
                            enterprise ERP landscapes for the world's most resilient newsrooms
                            and global broadcast conglomerates.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">

                        <a href="#flagship-clients"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary-container text-white font-label-md text-label-md tracking-wider hover:bg-primary transition-colors shadow-sm duration-200"
                        >
                            <span>EXPLORE CLIENT WORK</span>
                            <span className="material-symbols-outlined text-base">arrow_forward</span>
                        </a>

                        <a href="#practice-brochure"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-primary text-primary font-label-md text-label-md tracking-wider hover:bg-surface-container transition-colors duration-200"
                        >
                            <span className="material-symbols-outlined text-base">file_download</span>
                            <span>DOWNLOAD PRACTICE BRIEF</span>
                        </a>
                    </div>
                </div>

                {/* Hero Media Command Center Visual Container */}
                <div className="relative w-full h-[420px] sm:h-[460px] md:h-115 lg:h-140 rounded-xl overflow-hidden border border-outline-variant/80 shadow-md bg-deep-navy mb-16 group">
                    <img
                        src={media_hero}
                        alt="DOT1 Media Transformation Operations Command Center"
                        className="w-full h-full object-cover object-center brightness-95 contrast-105 transition-transform duration-700 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-deep-navy via-deep-navy/35 to-transparent" />

                    {/* Glassmorphic Executive Telemetry Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-3 sm:p-6 lg:p-8 bg-deep-navy/90 backdrop-blur-md border-t border-white/10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-1 gap-y-1 sm:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
                            {TELEMETRY_STATS.map((stat) => (
                                <div key={stat.label} className="pt-2 md:pt-0 md:px-4 first:px-0">
                                    <span className="block text-corporate-red font-label-sm text-[10px] sm:text-label-sm font-semibold tracking-wider">
                                        {stat.label}
                                    </span>
                                    <span className="block font-headline-lg text-lg sm:text-2xl sm:text-headline-lg text-white font-bold tracking-tight mt-1">
                                        {stat.value}
                                    </span>
                                    <span className="hidden sm:block font-body-md text-xs sm:text-body-md text-primary-fixed-dim">
                                        {stat.caption}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Executive Narrative Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-4">
                    {NARRATIVE_CARDS.map((card) => (
                        <div
                            key={card.title}
                            className="p-6 rounded-lg bg-surface-container-lowest border border-outline-variant/60 shadow-sm"
                        >
                            <div
                                className={`w-10 h-10 rounded ${card.iconBg} text-white flex items-center justify-center mb-4`}
                            >
                                <span className="material-symbols-outlined text-xl">{card.icon}</span>
                            </div>
                            <h3 className="font-headline-lg text-xl font-bold text-primary mb-3">
                                {card.title}
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                {card.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div >
        </section >
    );
}