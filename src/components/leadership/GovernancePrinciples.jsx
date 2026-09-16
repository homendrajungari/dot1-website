import { GOVERNANCE_PRINCIPLES } from "../../data/leadershipData";

export default function GovernancePrinciples() {
    return (
        <section className="pb-24 px-5 md:px-margin-desktop overflow-x-hidden">
            <div className="max-w-container-max mx-auto min-w-0">
                <div className="border-t border-outline-variant/40 pt-16">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
                        <div className="min-w-0">
                            <div className="inline-flex items-center gap-2 bg-surface-muted px-3 sm:px-3.5 py-1.5 rounded-lg border border-outline-variant/50 mb-3 max-w-full">
                                <span className="w-2 h-2 rounded-full bg-corporate-red shrink-0"></span>
                                <span className="font-label-sm text-label-sm font-semibold tracking-wider text-primary uppercase break-words">
                                    Transformation Governance Framework
                                </span>
                            </div>
                            <h3 className="font-headline-xl text-headline-xl text-primary tracking-tight break-words">
                                Executive Governance & Advisory Principles
                            </h3>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl min-w-0 break-words">
                            Structured to assure board-level accountability, agile delivery velocity, and
                            measurable enterprise value at every program juncture.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {GOVERNANCE_PRINCIPLES.map((principle) => (
                            <div
                                key={principle.title}
                                className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 sm:p-8 custom-shadow-card flex flex-col justify-between min-w-0"
                            >
                                <div className="space-y-4 min-w-0">
                                    <div className="w-12 h-12 rounded-lg bg-surface-muted flex items-center justify-center text-primary border border-outline-variant/30 shrink-0">
                                        <span className="material-symbols-outlined text-[28px]">{principle.icon}</span>
                                    </div>
                                    <h4 className="font-headline-lg text-headline-lg text-primary tracking-tight break-words">
                                        {principle.title}
                                    </h4>
                                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed break-words">
                                        {principle.body}
                                    </p>
                                </div>
                                <div className="mt-8 pt-4 border-t border-outline-variant/30 font-label-sm text-label-sm text-corporate-red font-semibold uppercase tracking-wider break-words">
                                    {principle.footerLabel}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}