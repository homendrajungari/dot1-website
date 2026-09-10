import { OPERATION_ADVISORY_CARDS } from "../../data/managementConsultingData";

export default function OperationAdvisorySection() {
    return (
        <section
            id="operation-advisory"
            className="py-20 md:py-24 bg-surface-muted scroll-mt-6 border-b border-surface-container"
        >
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-4 border-b border-outline-variant/30">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-label-md text-label-md font-bold text-corporate-red">PILLAR 02</span>
                            <span className="h-px w-6 bg-corporate-red" />
                            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                                Execution Excellence
                            </span>
                        </div>
                        <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold">
                            Operation Advisory
                        </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-4 md:mt-0">
                        Refining operating rhythms, standardizing analytical problem solving, and building high-performance operational units geared for relentless value creation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    {OPERATION_ADVISORY_CARDS.map((card) => (
                        <div
                            key={card.id}
                            className="bg-surface-container-lowest p-8 border border-outline-variant/30 shadow-[0px_4px_20px_rgba(15,31,61,0.04)] flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <span className={`font-label-sm text-label-sm font-semibold ${card.eyebrowColor}`}>
                                        {card.eyebrow}
                                    </span>
                                    <span className="material-symbols-outlined text-[24px] text-primary">{card.icon}</span>
                                </div>
                                <h3 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-3">
                                    {card.title}
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
                                    {card.description}
                                </p>
                            </div>
                            <div className={`p-4 bg-surface-muted border-l-2 ${card.deliverableBorder}`}>
                                <span className="block font-label-sm text-label-sm font-bold text-primary mb-1">
                                    Key Deliverable
                                </span>
                                <span className="font-body-md text-body-md text-on-surface-variant">{card.deliverable}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}