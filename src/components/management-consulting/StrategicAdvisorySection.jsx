import { STRATEGIC_ADVISORY_CARDS } from "../../data/managementConsultingData";

export default function StrategicAdvisorySection() {
    return (
        <section
            id="strategic-advisory"
            className="py-20 md:py-24 bg-surface scroll-mt-6 border-b border-surface-container"
        >
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-4 border-b border-outline-variant/30">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-label-md text-label-md font-bold text-corporate-red">PILLAR 01</span>
                            <span className="h-px w-6 bg-corporate-red" />
                            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                                Executive Leadership
                            </span>
                        </div>
                        <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold">
                            Strategic Advisory
                        </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-4 md:mt-0">
                        Enabling boardrooms and executive directors to calibrate corporate direction, optimize asset portfolios, and shepherd organizational transformation without friction.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    {STRATEGIC_ADVISORY_CARDS.map((card) => (
                        <div
                            key={card.id}
                            className="bg-white p-8 border border-outline-variant/40 hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className={`w-12 h-12 flex items-center justify-center bg-surface-muted ${card.iconColor} mb-6 border-l-2 ${card.borderColor}`}>
                                    <span className="material-symbols-outlined text-[24px]">{card.icon}</span>
                                </div>
                                <h3 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-3">
                                    {card.title}
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                                    {card.description}
                                </p>
                            </div>
                            <div className="pt-6 border-t border-surface-container space-y-2.5">
                                {card.bullets.map((bullet) => (
                                    <div key={bullet} className="flex items-center gap-2 font-label-sm text-label-sm text-primary">
                                        <span className="material-symbols-outlined text-[16px] text-corporate-red">check</span>
                                        <span>{bullet}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}