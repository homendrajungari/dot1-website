import { Link } from "react-router-dom";
import { CATEGORY_SWITCH } from "../../data/productSuiteData";

export default function ProductSuiteHeroSection() {
    return (
        <section className="w-full bg-surface-container-lowest border-b border-outline-variant pt-12 pb-16 md:pb-24">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
                    <div className="lg:col-span-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-muted border border-outline-variant rounded mb-4">
                            <span className="w-2 h-2 rounded-full bg-corporate-red animate-pulse" />
                            <span className="font-label-sm text-label-sm text-primary tracking-wider uppercase font-semibold">
                                Proprietary IP Ecosystem
                            </span>
                        </div>

                        <h1 className="font-headline-xl md:font-display-lg text-headline-xl md:text-display-lg text-primary tracking-tight font-extrabold mb-6">
                            Enterprise Product Suite
                        </h1>

                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                            Architected for enterprise velocity and precision. DOT1's
                            proprietary solutions drive seamless interoperability across
                            media monetization platforms and contingent workforce
                            governance.
                        </p>
                    </div>

                    {/* Dual-Pillar Category Switch */}
                    <div className="lg:col-span-4 w-full">
                        <div className="bg-surface-muted p-2 border border-outline-variant rounded-lg flex flex-col gap-2">
                            {CATEGORY_SWITCH.map((item) => (

                                <a key={item.id}
                                    href={`#${item.id}`}
                                    className={`group flex items-center justify-between p-3.5 bg-surface-container-lowest ${item.hoverBorder} border border-transparent rounded transition-all duration-200 shadow-sm`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2.5 h-8 ${item.accentColor} rounded-sm`} />
                                        <div>
                                            <span className="block font-label-md text-label-md text-primary font-bold">
                                                {item.title}
                                            </span>
                                            <span className="block font-label-sm text-label-sm text-on-surface-variant">
                                                {item.subtitle}
                                            </span>
                                        </div>
                                    </div>
                                    <span
                                        className={`material-symbols-outlined text-outline ${item.hoverIcon} transition-colors`}
                                    >
                                        arrow_downward
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}