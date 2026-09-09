import { UKG_PILLARS } from "../../data/ukgServicesData";

export default function UkgPillarsSection() {
    return (
        <section className="py-16 md:py-24 bg-white border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="text-xs font-bold text-brand-teal uppercase tracking-widest">
                        Enterprise Advantage
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy mt-1 tracking-tight">
                        Why Enterprises Choose DOT1 for UKG
                    </h2>
                    <p className="text-slate-600 mt-2 text-sm sm:text-base">
                        Delivering technical rigor and human-centered design to ensure
                        long-term workforce adoption and measurable ROI.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {UKG_PILLARS.map((pillar) => (
                        <div
                            key={pillar.title}
                            className={`bg-slate-50 border border-slate-200/90 rounded-2xl p-7 executive-card flex flex-col justify-between${pillar.span ? " md:col-span-2 lg:col-span-2" : ""
                                }`}
                        >
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200/80 flex items-center justify-center text-brand-teal text-xl mb-5">
                                    <i className={`fa-solid ${pillar.icon}`} />
                                </div>
                                <h3 className="text-lg font-bold text-brand-navy mb-2">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-slate-200/70 text-xs font-semibold text-brand-teal flex items-center gap-1">
                                <span>{pillar.tag}</span>
                                <i className="fa-solid fa-arrow-right text-[10px]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}