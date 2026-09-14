import { PILLARS } from "../../data/othersData";

export default function OthersPillars() {
    return (
        <section className="my-16">
            <div className="mb-10">
                <span className="font-label-md text-label-md text-corporate-red uppercase font-bold tracking-widest block mb-2">
                    PRACTICE ARCHITECTURE
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary font-bold tracking-tight">
                    Three Pillars of Industrial Transformation
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-2">
                    Purpose-built technology interventions engineered to eliminate
                    systemic bottlenecks across mission-critical asset lifecycles and
                    highly distributed human capital.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PILLARS.map((pillar) => (
                    <div
                        key={pillar.number}
                        className="bg-surface-container-lowest p-8 rounded border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between shadow-sm"
                    >
                        <div>
                            <div className="w-12 h-12 rounded bg-surface-muted border border-outline-variant flex items-center justify-center text-primary mb-6">
                                <span className="material-symbols-outlined text-2xl">
                                    {pillar.icon}
                                </span>
                            </div>
                            <p className="font-label-sm text-label-sm text-outline uppercase font-semibold mb-1">
                                PILLAR {pillar.number}
                            </p>
                            <h3 className="font-headline-lg text-xl md:text-2xl text-primary font-bold mb-4 tracking-tight leading-snug">
                                {pillar.title}
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                                {pillar.description}
                            </p>
                        </div>
                        <ul className="space-y-2 border-t border-outline-variant pt-4 text-on-surface-variant font-label-sm text-label-sm">
                            {pillar.points.map((point) => (
                                <li key={point} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-corporate-red shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}