import { CIO_ADVISORY_CARDS } from "../../data/managementConsultingData";

export default function CioAdvisorySection() {
    return (
        <section
            id="cio-advisory"
            className="py-20 md:py-24 bg-surface scroll-mt-6 border-b border-surface-container"
        >
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-4 border-b border-outline-variant/30">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-label-md text-label-md font-bold text-corporate-red">PILLAR 03</span>
                            <span className="h-px w-6 bg-corporate-red" />
                            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                                Technology Stewardship
                            </span>
                        </div>
                        <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold">
                            CIO Advisory
                        </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-4 md:mt-0">
                        Partnering with Chief Information Officers and IT steering groups to maximize return on digital investments, align spend with business value, and reinforce governance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    {CIO_ADVISORY_CARDS.map((card) => (
                        <div
                            key={card.id}
                            className="border border-outline-variant/40 bg-white p-8 flex flex-col justify-between hover:border-primary transition-colors"
                        >
                            <div>
                                <div className={`font-label-sm text-label-sm tracking-widest font-semibold mb-2 ${card.eyebrowColor}`}>
                                    {card.eyebrow}
                                </div>
                                <h3 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-4">
                                    {card.title}
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                                    {card.description}
                                </p>
                            </div>
                            <ul className="space-y-3 pt-6 border-t border-surface-container font-body-md text-body-md text-on-surface-variant">
                                {card.bullets.map((bullet) => (
                                    <li key={bullet.label} className="flex items-start gap-2">
                                        <span className={`material-symbols-outlined text-[18px] mt-0.5 ${card.iconColor}`}>
                                            {bullet.icon}
                                        </span>
                                        <span>{bullet.label}</span>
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