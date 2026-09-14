import { PRACTICE_PILLARS } from "../../data/automobileData";

export default function PracticePillars() {
    return (
        <section className="space-y-8">
            <div className="border-b border-outline-variant/40 pb-4">
                <span className="font-label-md text-label-md text-corporate-red font-bold tracking-wider">
                    STRATEGIC PILLARS
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight mt-1">
                    Practice Capabilities & Architecture
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PRACTICE_PILLARS.map((pillar) => (
                    <div
                        key={pillar.id}
                        className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/80 custom-shadow-ambient flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
                    >
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-lg bg-surface-muted border border-outline-variant/50 flex items-center justify-center text-primary-container">
                                <span className="material-symbols-outlined text-2xl">
                                    {pillar.icon}
                                </span>
                            </div>
                            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-semibold">
                                {pillar.title}
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                {pillar.description}
                            </p>
                        </div>
                        <div className="pt-6 mt-6 border-t border-outline-variant/30 space-y-2">
                            {pillar.highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-xs font-label-sm text-primary font-semibold"
                                >
                                    <span className="material-symbols-outlined text-sm text-corporate-red">
                                        check_circle
                                    </span>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}