import { EXEC_METRICS } from "../../data/leadershipData";

export default function LeadershipHero() {
    return (
        <section className="w-full bg-surface-container-lowest border-b border-outline-variant/40 pt-16 pb-20 px-5 md:px-margin-desktop overflow-x-hidden">
            <div className="max-w-container-max mx-auto min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <div className="inline-flex items-center gap-2 bg-surface-muted px-3 sm:px-3.5 py-1.5 rounded-lg border border-outline-variant/50 max-w-full">
                        <span className="w-2 h-2 rounded-full bg-corporate-red shrink-0"></span>
                        <span className="font-label-sm text-label-sm font-semibold tracking-wider text-primary break-words">
                            LEADERSHIP & GOVERNANCE • ANDERSEN CONSULTING MEMBER FIRM
                        </span>
                    </div>
                    <div className="hidden sm:inline-flex items-center gap-1.5 text-on-surface-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px] text-primary shrink-0">verified</span>
                        <span className="break-words">Global Practice Steering Board</span>
                    </div>
                </div>

                <div className="max-w-4xl min-w-0">
                    <h1 className="font-headline-xl text-headline-xl md:font-display-lg md:text-display-lg text-primary tracking-tight mb-6 break-words">
                        Visionary Minds. <br className="hidden sm:inline" />Proven Practitioners.
                    </h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed break-words">
                        Over 35 years of collective transformation mastery driving SAP, UKG workforce
                        management, and enterprise digital solutions across global markets.
                    </p>
                </div>

                <div className="mt-14 pt-10 border-t border-outline-variant/30 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {EXEC_METRICS.map((metric) => (
                        <div
                            key={metric.label}
                            className="p-3 sm:p-4 bg-surface-muted/70 rounded-xl border border-outline-variant/30 min-w-0"
                        >
                            <div
                                className={
                                    metric.small
                                        ? "font-headline-lg text-headline-lg font-bold text-primary tracking-tight break-words"
                                        : `font-headline-xl text-headline-xl font-bold tracking-tight break-words ${metric.accent === "corporate-red" ? "text-corporate-red" : "text-primary"
                                        }`
                                }
                            >
                                {metric.value}
                            </div>
                            <div className="font-label-md text-label-md text-on-surface-variant mt-1 break-words">
                                {metric.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}