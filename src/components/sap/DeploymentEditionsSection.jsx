import { DEPLOYMENT_EDITIONS } from "../../data/sapServicesData";

export default function DeploymentEditionsSection() {
    return (
        <section className="w-full py-20 md:py-28 bg-surface-muted border-b border-outline-variant/30" id="deployment-models">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="max-w-3xl mb-16">
                    <div className="text-corporate-red font-label-md text-label-md uppercase tracking-wider mb-2 font-bold">
                        Tailored Cloud Architecture
                    </div>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container mb-4">
                        SAP Cloud Deployment Editions &amp; Managed AMS
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Choose the deployment architecture that fits your compliance, modification, and total cost of
                        ownership requirements under RISE with SAP.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {DEPLOYMENT_EDITIONS.map((edition) => (
                        <div
                            key={edition.title}
                            className={`relative rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${edition.highlighted
                                    ? "bg-surface-container-lowest border-2 border-primary-container shadow-[0px_8px_30px_rgba(15,31,61,0.08)]"
                                    : "bg-surface-container-lowest border border-outline-variant/60 shadow-[0px_4px_20px_rgba(15,31,61,0.04)] hover:border-corporate-red/50"
                                }`}
                        >
                            {edition.ribbon && (
                                <div className="absolute -top-3.5 right-6 px-3.5 py-0.5 bg-corporate-red text-white text-label-sm font-bold rounded uppercase tracking-wider shadow-sm">
                                    {edition.ribbon}
                                </div>
                            )}

                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`w-12 h-12 rounded flex items-center justify-center ${edition.iconBg} ${edition.iconColor}`}>
                                        <span className="material-symbols-outlined text-[28px]">{edition.icon}</span>
                                    </div>
                                    <span className={`px-3 py-1 rounded font-label-sm text-label-sm border ${edition.badgeClass}`}>
                                        {edition.badge}
                                    </span>
                                </div>

                                <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold mb-2">
                                    {edition.title}
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-6">{edition.description}</p>

                                <div className="border-t border-outline-variant/30 pt-6 mb-6">
                                    <h4 className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider mb-4">
                                        Core Architectural Features
                                    </h4>
                                    <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
                                        {edition.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-2.5">
                                                <span className="material-symbols-outlined text-corporate-red text-[18px] shrink-0 mt-0.5">
                                                    check_circle
                                                </span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div
                                className={`pt-6 border-t border-outline-variant/40 -mx-8 -mb-8 p-8 rounded-b-xl ${edition.highlighted ? "bg-surface-container/60" : "bg-surface-muted/50"
                                    }`}
                            >
                                <span className={`font-label-sm text-label-sm uppercase block mb-1 ${edition.fitLabelClass}`}>
                                    Ideal Strategic Fit
                                </span>
                                <p className="font-label-md text-label-md text-primary font-medium">{edition.fit}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}