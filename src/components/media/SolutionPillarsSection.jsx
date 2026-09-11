import { SOLUTION_PILLARS } from "../../data/mediaEntertainmentData";

export default function SolutionPillarsSection() {
    return (
        <section className="w-full py-16 lg:py-24 bg-surface-muted border-b border-outline-variant/60">
            <div className="max-w-container-max mx-auto px-6 md:px-12 lg:px-margin-desktop">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                    <div>
                        <span className="font-label-md text-label-md text-corporate-red font-bold tracking-wider uppercase block mb-2">
                            PROPRIETARY MEDIA VERSE SUITE
                        </span>
                        <h2 className="font-headline-xl text-3xl md:text-headline-xl text-primary font-bold tracking-tight">
                            Enterprise Solution Pillars
                        </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-4 md:mt-0">
                        Engineered specifically to solve high-density transactional
                        complexity across print circulation, cross-media ad booking, and
                        broadcast accounting.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SOLUTION_PILLARS.map((pillar) => (
                        <div
                            key={pillar.id}
                            className="bg-surface-container-lowest p-7 rounded-xl border border-outline-variant/80 shadow-sm hover:-translate-y-1 transition-transform duration-200 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-5">
                                    <span className="px-2.5 py-1 bg-surface-container rounded text-xs font-semibold text-primary">
                                        {pillar.tag}
                                    </span>
                                    <span className="material-symbols-outlined text-primary text-2xl">
                                        {pillar.icon}
                                    </span>
                                </div>
                                <h3 className="font-headline-lg text-2xl font-bold text-primary mb-2">
                                    {pillar.title}
                                </h3>
                                <p className="font-label-md text-label-md text-corporate-red font-bold mb-3">
                                    {pillar.subtitle}
                                </p>
                                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6">
                                    {pillar.description}
                                </p>
                            </div>
                            <ul className="border-t border-outline-variant/40 pt-4 space-y-2 text-xs font-medium text-on-surface-variant">
                                {pillar.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-corporate-red" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}