import { ADVISORY_FRAMEWORK_PHASES } from "../../data/managementConsultingData";

export default function AdvisoryFrameworkSection() {
    return (
        <section id="advisory-framework" className="py-20 md:py-24 bg-surface-muted scroll-mt-6">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="font-label-sm text-label-sm text-corporate-red font-bold uppercase tracking-widest">
                        Consulting Methodology
                    </span>
                    <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold mt-2 mb-4">
                        The DOT1 Advisory Framework
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                        A disciplined, four-phase governance mechanism engineered to convert board-level vision into sustainable operational momentum and audited business value.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {ADVISORY_FRAMEWORK_PHASES.map((phase) => (
                        <div
                            key={phase.id}
                            className={`bg-surface-container-lowest p-8 border-t-4 ${phase.topBorder} border border-outline-variant/30 relative flex flex-col justify-between`}
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-label-sm text-label-sm text-outline">PHASE {phase.id}</span>
                                    <span className={`material-symbols-outlined text-[20px] ${phase.iconColor}`}>{phase.icon}</span>
                                </div>
                                <h3 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-3">
                                    {phase.title}
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                                    {phase.description}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-surface-container">
                                <span className="font-label-sm text-label-sm font-semibold text-primary block mb-1">
                                    Key Deliverable
                                </span>
                                <span className="font-body-md text-body-md text-on-surface-variant">{phase.deliverable}</span>
                            </div>
                        </div>
                    ))}
                </div>
                
            </div>
        </section>
    );
}