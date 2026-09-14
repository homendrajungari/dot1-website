import { HERO_TELEMETRY_BADGES, HERO_METRICS } from "../../data/othersData";
import heroImage from "../../assets/img/other-hero.jpeg";

export default function OthersHero() {
    return (
        <section className="my-8 sm:my-10 md:my-12">
            <div className="relative w-full rounded overflow-hidden border border-outline-variant bg-deep-navy shadow-sm">

                {/* Top telemetry bar */}
                <div className="relative z-10 bg-deep-navy px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-white/10">
                    {HERO_TELEMETRY_BADGES.map((badge) => (
                        <div
                            key={badge.text}
                            className={`items-center gap-1.5 sm:gap-2 bg-white/5 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded border border-white/20 font-label-sm text-[10px] sm:text-label-sm max-w-full min-w-0 ${badge.hideOnMobile
                                ? "hidden sm:inline-flex text-surface-variant"
                                : "inline-flex text-white"
                                }`}
                        >
                            {badge.pulse && (
                                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                            )}
                            {badge.icon && (
                                <span className="material-symbols-outlined text-xs sm:text-sm flex-shrink-0">
                                    {badge.icon}
                                </span>
                            )}
                            <span className="truncate">{badge.text}</span>
                        </div>
                    ))}
                </div>

                {/* Image — nothing overlaid on top of it anymore */}
                <div className="relative h-48 sm:h-72 md:h-100 w-full">
                    <img
                        src={heroImage}
                        alt="Infrastructure command room showing executive telemetry, maritime port scheduling, and global energy distribution networks"
                        className="w-full h-full object-cover opacity-90 brightness-95"
                    />
                    {/* Very light bottom fade, purely cosmetic, no text sits on it */}
                    <div className="absolute inset-0 bg-linear-to-t from-deep-navy/50 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Metric badges — own section below the image */}
                <div className="p-3 sm:p-5 md:p-8 bg-deep-navy border-t border-white/10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
                        {HERO_METRICS.map((metric) => (
                            <div
                                key={metric.label}
                                className="bg-primary/70 backdrop-blur-md p-3 sm:p-4 rounded border border-white/10 text-white min-w-0"
                            >
                                <p
                                    className={`font-headline-lg text-[1.15rem] sm:text-headline-lg font-bold tracking-tight leading-tight break-words ${metric.highlight ? "text-secondary-fixed" : "text-white"
                                        }`}
                                >
                                    {metric.value}
                                </p>
                                <p className="font-label-sm text-label-sm text-surface-variant font-medium mt-1 break-words">
                                    {metric.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}