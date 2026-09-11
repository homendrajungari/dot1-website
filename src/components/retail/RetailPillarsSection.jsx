import { RETAIL_PILLARS } from "../../data/retailData";

export default function RetailPillarsSection() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-20">
            <div className="mb-10 text-center sm:text-left">
                <span className="text-retail-red font-bold text-xs uppercase tracking-widest block mb-2">
                    Practice Architecture
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-retail-navy tracking-tight font-display">
                    End-to-End Enterprise Retail Transformation
                </h2>
                <p className="text-slate-600 text-base max-w-3xl mt-2 mx-auto sm:mx-0">
                    Bridging physical storefronts, e-commerce channels, and complex back-office ERP
                    into a synchronized, resilient operating model.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {RETAIL_PILLARS.map((pillar) => (
                    <div
                        key={pillar.title}
                        className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-retail-navy/30 transition-all duration-300 flex flex-col justify-between"
                    >
                        <div>
                            <div
                                className={`w-12 h-12 rounded-xl ${pillar.iconBg} ${pillar.iconColor} flex items-center justify-center mb-6`}
                            >
                                <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold text-retail-navy mb-3 font-display">
                                {pillar.title}
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                {pillar.description}
                            </p>
                        </div>
                        <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs font-semibold text-slate-700">
                            {pillar.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-retail-red text-base">
                                        check_circle
                                    </span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}