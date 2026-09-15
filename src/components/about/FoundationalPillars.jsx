import { VALUES_LIST, APPROACH_STAGES, TECHNOLOGY_LIST } from "../../data/aboutData";

export default function FoundationalPillars() {
    return (
        <section className="w-full bg-surface-container-low py-20 border-t border-outline-variant/50">
            <div className="max-w-container-max mx-auto px-4 sm:px-8 lg:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="font-label-md text-label-md text-corporate-red font-bold uppercase tracking-widest">
                        Enterprise Architecture & Ethos
                    </span>
                    <h2 className="font-headline-xl text-headline-xl text-deep-navy font-bold mt-2">FOUNDATIONAL PILLARS</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mt-3">
                        The guiding principles, implementation methodology, and certified technology practices powering
                        high-impact enterprise execution.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Pillar 1: Our Values */}
                    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between pb-6 border-b border-outline-variant/40">
                                <div>
                                    <span className="font-label-sm text-label-sm text-corporate-red font-bold">PILLAR I</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5">Our Values</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-deep-navy">
                                    <span className="material-symbols-outlined text-2xl">shield</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {VALUES_LIST.map((value) => (
                                    <div key={value.title} className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-corporate-red text-lg">check_circle</span>
                                            <h4 className="font-headline-lg-mobile text-[16px] font-bold text-deep-navy">{value.title}</h4>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface-variant pl-7">{value.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline">Institutional Standard of Care</span>
                        </div>
                    </div>

                    {/* Pillar 2: Our Approach */}
                    <div className="rounded-xl bg-surface-container-lowest border-2 border-primary-container card-shadow card-shadow-hover transition-all p-8 flex flex-col justify-between relative">
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary font-label-sm text-label-sm px-4 py-1 rounded-full uppercase tracking-wider">
                            Methodology Engine
                        </div>
                        <div>
                            <div className="flex items-center justify-between pb-6 border-b border-outline-variant/40 pt-2">
                                <div>
                                    <span className="font-label-sm text-label-sm text-secondary font-bold">PILLAR II</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5">Our Approach</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-secondary-fixed/50 flex items-center justify-center text-on-secondary-fixed">
                                    <span className="material-symbols-outlined text-2xl">route</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {APPROACH_STAGES.map((stage) => (
                                    <div key={stage.label} className={`p-4 rounded-lg bg-surface-container-low border-l-4 ${stage.borderColor}`}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={`font-label-md text-label-md font-bold ${stage.labelColor}`}>{stage.label}</span>
                                            <span className="font-label-sm text-label-sm text-outline">{stage.stage}</span>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface font-medium">{stage.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline">Iterative Value Acceleration</span>
                        </div>
                    </div>

                    {/* Pillar 3: Our Technology */}
                    <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between pb-6 border-b border-outline-variant/40">
                                <div>
                                    <span className="font-label-sm text-label-sm text-primary-container font-bold">PILLAR III</span>
                                    <h3 className="font-headline-lg text-headline-lg text-deep-navy font-bold mt-0.5">Our Technology</h3>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-deep-navy">
                                    <span className="material-symbols-outlined text-2xl">terminal</span>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                {TECHNOLOGY_LIST.map((tech) => (
                                    <div key={tech.title} className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-deep-navy text-lg">{tech.icon}</span>
                                            <h4 className="font-headline-lg-mobile text-[16px] font-bold text-deep-navy">{tech.title}</h4>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface-variant pl-7">{tech.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-center">
                            <span className="font-label-sm text-label-sm text-outline">Certified Partner Ecosystem</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}