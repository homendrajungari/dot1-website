import { VALUES_LIST, APPROACH_STAGES, TECHNOLOGY_LIST } from "../../data/aboutData";

export default function FoundationalPillars() {
    return (
        <section className="w-full bg-surface-container-low py-20 border-t border-outline-variant/50 overflow-x-hidden">
            <div className="max-w-container-max mx-auto px-4 sm:px-8 lg:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-16 min-w-0">
                    <span className="font-label-md text-label-md text-corporate-red font-bold uppercase tracking-widest break-words">
                        Enterprise Architecture & Ethos
                    </span>
                    <h2 className="font-headline-xl text-headline-xl text-deep-navy font-bold mt-2 break-words">FOUNDATIONAL PILLARS</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mt-3 break-words">
                        The guiding principles, implementation methodology, and certified technology practices powering
                        high-impact enterprise execution.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Pillar 1: Our Values */}
                    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all p-6 sm:p-8 flex flex-col justify-between min-w-0">
                        <div className="min-w-0">
                            <div className="flex items-center justify-between gap-3 pb-6 border-b border-outline-variant/40">
                                <div className="min-w-0">
                                    <span className="font-label-sm text-label-sm text-corporate-red font-bold break-words">PILLAR I</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5 break-words">Our Values</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-deep-navy shrink-0">
                                    <span className="material-symbols-outlined text-2xl">shield</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {VALUES_LIST.map((value) => (
                                    <div key={value.title} className="space-y-1 min-w-0">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="material-symbols-outlined text-corporate-red text-lg shrink-0">check_circle</span>
                                            <h4 className="font-headline-lg-mobile text-[16px] font-bold text-deep-navy break-words min-w-0">{value.title}</h4>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface-variant pl-7 break-words">{value.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline break-words">Institutional Standard of Care</span>
                        </div>
                    </div>

                    {/* Pillar 2: Our Approach */}
                    <div className="rounded-xl bg-surface-container-lowest border-2 border-primary-container card-shadow card-shadow-hover transition-all p-6 sm:p-8 flex flex-col justify-between relative min-w-0">
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary font-label-sm text-label-sm px-3 sm:px-4 py-1 rounded-full uppercase tracking-wider whitespace-nowrap max-w-[90%] truncate">
                            Methodology Engine
                        </div>
                        <div className="min-w-0">
                            <div className="flex items-center justify-between gap-3 pb-6 border-b border-outline-variant/40 pt-2">
                                <div className="min-w-0">
                                    <span className="font-label-sm text-label-sm text-secondary font-bold break-words">PILLAR II</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5 break-words">Our Approach</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-secondary-fixed/50 flex items-center justify-center text-on-secondary-fixed shrink-0">
                                    <span className="material-symbols-outlined text-2xl">route</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {APPROACH_STAGES.map((stage) => (
                                    <div key={stage.label} className={`p-4 rounded-lg bg-surface-container-low border-l-4 min-w-0 ${stage.borderColor}`}>
                                        <div className="flex items-center justify-between gap-2 mb-1 flex-wrap min-w-0">
                                            <span className={`font-label-md text-label-md font-bold break-words ${stage.labelColor}`}>{stage.label}</span>
                                            <span className="font-label-sm text-label-sm text-outline whitespace-nowrap shrink-0">{stage.stage}</span>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface font-medium break-words">{stage.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline break-words">Iterative Value Acceleration</span>
                        </div>
                    </div>

                    {/* Pillar 3: Our Technology */}
                    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all p-6 sm:p-8 flex flex-col justify-between min-w-0">
                        <div className="min-w-0">
                            <div className="flex items-center justify-between gap-3 pb-6 border-b border-outline-variant/40">
                                <div className="min-w-0">
                                    <span className="font-label-sm text-label-sm text-primary-container font-bold break-words">PILLAR III</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5 break-words">Our Technology</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-deep-navy shrink-0">
                                    <span className="material-symbols-outlined text-2xl">terminal</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {TECHNOLOGY_LIST.map((tech) => (
                                    <div key={tech.title} className="space-y-1 min-w-0">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="material-symbols-outlined text-deep-navy text-lg shrink-0">{tech.icon}</span>
                                            <h4 className="font-headline-lg-mobile text-[16px] font-bold text-deep-navy break-words min-w-0">{tech.title}</h4>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface-variant pl-7 break-words">{tech.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline break-words">Certified Partner Ecosystem</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}