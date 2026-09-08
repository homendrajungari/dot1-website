import { ACCELERATORS } from "../../data/sapServicesData";

export default function AdvantageSection() {
    return (
        <section className="w-full py-20 md:py-28 bg-surface-container-lowest">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <div className="text-corporate-red font-label-md text-label-md uppercase tracking-wider mb-2 font-bold">
                            The DOT1 Edge
                        </div>
                        <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary-container mb-6 leading-tight">
                            Why Fortune 500 &amp; Regional Leaders Trust DOT1
                        </h2>
                        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                            We do not treat SAP projects as transactional software installations. We apply consulting rigor,
                            Andersen Consulting Global Bench standards, and battle-tested intellectual property to accelerate
                            time-to-value.
                        </p>
                        <div className="p-6 bg-surface-muted border-l-4 border-corporate-red rounded-r-lg">
                            <p className="font-body-md text-body-md text-primary italic font-medium">
                                "Our Clean Core architecture guarantees that every customization is future-proofed against
                                upcoming SAP release cycles, keeping your maintenance costs permanently constrained."
                            </p>
                            <div className="mt-4 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-primary-container text-white flex items-center justify-center font-bold text-label-sm">
                                    D1
                                </div>
                                <div>
                                    <div className="font-label-md text-label-md font-bold text-primary">SAP Practice Leadership</div>
                                    <div className="font-label-sm text-label-sm text-outline">DOT1 Solutions Private Limited</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {ACCELERATORS.map((item) => (
                            <div
                                key={item.title}
                                className="p-6 bg-surface-muted rounded-xl border border-outline-variant/60 shadow-sm hover:border-primary-container transition-all"
                            >
                                <div className={`p-2.5 rounded bg-surface-container-lowest w-fit mb-4 ${item.iconColor}`}>
                                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                                </div>
                                <h3 className="font-label-md text-label-md font-bold text-primary mb-2">{item.title}</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}