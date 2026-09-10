import {
    INNOVATION_TAGS,
    ADOPTION_METRICS,
    INNOVATION_CAPABILITIES,
} from "../../data/managementConsultingData";

export default function InnovationGrowthSection() {
    return (
        <section id="innovation-growth" className="py-20 md:py-24 bg-primary text-white scroll-mt-6">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="font-label-md text-label-md font-bold text-secondary-fixed">PILLAR 04</span>
                            <span className="h-px w-8 bg-secondary-fixed" />
                            <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">
                                Enterprise Horizon Planning
                            </span>
                        </div>
                        <h2 className="font-headline-xl text-headline-xl text-white tracking-tight font-bold mb-6">
                            Enterprise Innovation &amp; Digital Growth Strategy
                        </h2>
                        <p className="font-body-lg text-body-lg text-surface-variant leading-relaxed mb-6">
                            DOT1 equips global enterprises to scale breakthrough capabilities through pragmatic digital enablement, internal venture incubators, and enterprise automation pipelines. We eliminate speculative hype in favor of engineered architectures that drive bottom-line enterprise expansion and competitive moats.
                        </p>
                        <div className="flex flex-wrap gap-4 text-on-primary font-label-md text-label-md">
                            {INNOVATION_TAGS.map((tag) => (
                                <span
                                    key={tag.label}
                                    className="inline-flex items-center gap-2 bg-primary-container px-4 py-2 border border-outline-variant/20"
                                >
                                    <span className="material-symbols-outlined text-secondary-fixed text-[18px]">{tag.icon}</span>
                                    {tag.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Strategic metrics panel */}
                    <div className="lg:col-span-5 bg-deep-navy p-8 border border-white/10 relative">
                        <div className="absolute top-0 right-0 w-24 h-1 bg-corporate-red" />
                        <h3 className="font-headline-lg text-headline-lg text-white font-bold mb-4">Adoption Engineering</h3>
                        <p className="font-body-md text-body-md text-outline-variant leading-relaxed mb-8">
                            Moving organizations from speculative experimentation to resilient, production-ready enterprise systems that protect capital while capturing market share.
                        </p>
                        <div className="space-y-6">
                            {ADOPTION_METRICS.map((metric) => (
                                <div key={metric.id}>
                                    <div className="flex justify-between font-label-sm text-label-sm mb-1.5">
                                        <span className="text-white">{metric.label}</span>
                                        <span className="text-secondary-fixed font-bold">{metric.value}</span>
                                    </div>
                                    <div className="w-full bg-primary-container h-1.5">
                                        <div className={`${metric.barColor} h-1.5`} style={{ width: `${metric.widthPercent}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Triple innovation pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter pt-8 border-t border-white/10">
                    {INNOVATION_CAPABILITIES.map((capability) => (
                        <div key={capability.id} className="p-6 bg-primary-container/40 border border-white/5">
                            <span className="font-label-sm text-label-sm text-secondary-fixed font-bold block mb-2">
                                CAPABILITY {capability.id}
                            </span>
                            <h4 className="font-headline-lg text-headline-lg text-white mb-2">{capability.title}</h4>
                            <p className="font-body-md text-body-md text-surface-variant leading-relaxed">
                                {capability.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}