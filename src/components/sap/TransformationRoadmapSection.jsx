import { METHODOLOGY_PILLARS, ECOSYSTEM_TAGS } from "../../data/sapServicesData";
import sap_transformation from "../../assets/img/sap-transformation.png";

export default function TransformationRoadmapSection() {
    return (
        <section
            className="w-full py-20 md:py-28 bg-surface-muted border-b border-outline-variant/30"
            id="transformation-roadmap"
        >
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="max-w-3xl mb-10 md:mb-14">
                    <div className="text-corporate-red font-label-md text-label-md uppercase tracking-wider mb-2 font-bold">
                        Execution Excellence
                    </div>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container mb-4">
                        End-to-End SAP Lifecycle Execution &amp; Cloud Transformation
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Transitioning legacy SAP ECC systems or fragmented ERP workloads requires an architected methodology.
                        DOT1 combines deep industry playbooks with technical precision to eliminate migration risk and
                        maximize long-term agility.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
                    {/* Image + ecosystem tags */}
                    <div className="lg:col-span-6 flex flex-col">
                        <div className="bg-surface-container-lowest p-3 border border-outline-variant/60 rounded-xl shadow-[0px_4px_20px_rgba(15,31,61,0.05)] h-full flex flex-col justify-between">
                            {/* Height now scales with viewport instead of a flat 480px on every screen */}
                            <div className="overflow-hidden rounded-lg relative group flex-1 h-full min-h-64 sm:min-h-80 lg:min-h-120 flex flex-col">
                                <img
                                    className="w-full h-full object-cover rounded-lg group-hover:scale-[1.02] transition-transform duration-500 flex-1"
                                    alt="Intelligent enterprise software architecture, glowing data visualization dashboard showing ERP analytics and business intelligence"
                                    src={sap_transformation}
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed mb-1 font-semibold">
                                        Strategic Roadmapping
                                    </div>
                                    <div className="font-headline-lg-mobile md:text-headline-lg-mobile font-semibold">
                                        Cloud Migration &amp; Coexistence Architecture
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 pt-4 border-t border-outline-variant/40 px-3 pb-2">
                                <span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider block mb-3">
                                    Peripheral &amp; Ecosystem Integration
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {ECOSYSTEM_TAGS.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 bg-surface-container border border-outline-variant/50 text-on-surface text-label-sm font-medium rounded"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3-Pillar Methodology */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                        {METHODOLOGY_PILLARS.map((pillar) => (
                            <div
                                key={pillar.number}
                                className="bg-surface-container-lowest p-5 sm:p-6 lg:p-7 border border-outline-variant/60 rounded-xl shadow-[0px_4px_20px_rgba(15,31,61,0.04)] hover:border-corporate-red/60 transition-all"
                            >
                                {/* flex-wrap lets the badge drop below the title on very narrow screens
                                    instead of squeezing both into one cramped row */}
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded bg-primary-container text-white flex items-center justify-center font-bold text-label-md shrink-0">
                                            {pillar.number}
                                        </span>
                                        <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-semibold">
                                            {pillar.title}
                                        </h3>
                                    </div>
                                    <span className={`font-label-sm text-label-sm font-bold px-2.5 py-1 rounded ${pillar.tagClass}`}>
                                        {pillar.tag}
                                    </span>
                                </div>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-4">{pillar.description}</p>
                                <ul className="font-label-sm text-label-sm text-primary space-y-2 border-t border-outline-variant/30 pt-3">
                                    {pillar.points.map((point) => (
                                        <li key={point} className="flex items-center gap-2">
                                            <span className={`material-symbols-outlined text-[16px] shrink-0 ${pillar.iconColor}`}>
                                                check_circle
                                            </span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}