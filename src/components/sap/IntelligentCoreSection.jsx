import { CORE_VALUE_PILLARS } from "../../data/sapServicesData";
import sap_arch from "../../assets/img/sap-arch.png";

export default function IntelligentCoreSection() {
    return (
        <section className="w-full py-20 md:py-28 bg-surface-container-lowest border-b border-outline-variant/30">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="text-corporate-red font-label-md text-label-md uppercase tracking-wider mb-2 font-bold">
                        The Intelligent Enterprise Core
                    </div>
                    <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary-container mb-5">
                        Real-Time Speed &amp; In-Memory Architecture
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        Built natively on the column-oriented in-memory SAP HANA database engine, SAP S/4HANA eliminates batch
                        latency and data aggregation layers, unifying transactional processing (OLTP) and analytical insights
                        (OLAP) into a single operational core.
                    </p>
                </div>

                <div className="mb-16 bg-surface-muted border border-outline-variant/60 rounded-2xl p-2 md:p-3 shadow-[0px_4px_24px_rgba(15,31,61,0.05)] overflow-hidden">
                    <div className="overflow-hidden rounded-xl bg-white flex flex-col items-center w-full">
                        <img
                            className="w-full h-auto block object-cover rounded-xl"
                            alt="Ultra-high-definition professional enterprise 3D isometric architecture diagram representing SAP S/4HANA Cloud and modern digital enterprise ecosystem"
                            src={sap_arch}
                        />
                    </div>
                    <div className="mt-4 px-3 py-2 flex flex-col md:flex-row items-center justify-between text-on-surface-variant gap-4">
                        <span className="font-label-sm text-label-sm text-outline flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[16px] text-corporate-red">hub</span>
                            Integrated Enterprise Cloud Topology • DOT1 Architecture Lab
                        </span>
                        <span className="font-label-sm text-label-sm font-medium text-primary">
                            Multi-protocol Integration: SAP BTP, OData, REST, and RFC Connectors
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {CORE_VALUE_PILLARS.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="bg-surface-container-lowest border border-outline-variant/60 p-8 rounded-xl shadow-sm hover:-translate-y-1 hover:border-primary-container transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded bg-surface-muted flex items-center justify-center mb-6 ${pillar.iconColor}`}>
                                <span className="material-symbols-outlined text-[28px]">{pillar.icon}</span>
                            </div>
                            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold mb-3">
                                {pillar.title}
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-4">
                                {pillar.description}
                            </p>
                            <div className="text-corporate-red font-label-sm text-label-sm font-bold flex items-center gap-1">
                                {pillar.tagline}
                                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}