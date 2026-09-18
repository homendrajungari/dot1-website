import { LIFECYCLE_STEPS } from "../../data/contactData";

export default function EngagementLifecycle() {
    return (
        <section className="w-full pb-20 md:pb-24 border-t border-outline-variant/30 pt-16">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-corporate-red">
                        STRUCTURED EXECUTION
                    </span>
                    <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-primary mt-1">
                        Enterprise Engagement Lifecycle
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-3">
                        Our systematic framework guarantees deterministic timelines, deep architectural rigor,
                        and enterprise risk containment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {LIFECYCLE_STEPS.map((step) => (
                        <div
                            key={step.number}
                            className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 relative group hover:border-primary transition-colors"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-headline-lg text-headline-lg font-bold text-outline-variant group-hover:text-corporate-red transition-colors">
                                    {step.number}
                                </span>
                                <span
                                    className={`font-label-sm text-label-sm px-2.5 py-0.5 rounded bg-surface-muted ${step.durationColorClass} font-semibold`}
                                >
                                    {step.duration}
                                </span>
                            </div>
                            <h4 className="font-label-md text-label-md font-bold text-primary mb-2">
                                {step.title}
                            </h4>
                            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}