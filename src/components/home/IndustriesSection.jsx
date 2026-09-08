import { INDUSTRIES } from "../../data/homeData";
import { Link } from "react-router-dom";

export default function IndustriesSection() {
    return (
        <section className="py-24 bg-surface-container-low border-y border-outline-variant/30" id="industries">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
                    <div>
                        <span className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold">
                            Cross-Industry Specialization
                        </span>
                        <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-2">
                            Industry Sectors We Empower
                        </h2>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-xl">
                            Proven templates and pre-configured solutions tailored to sector-specific compliance, supply
                            chain, and workforce demands.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {INDUSTRIES.map((industry) => (
                        industry.icon == "more" ? (
                            <Link
                                key={industry.label}
                                to="/industries"
                                className="p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/50 hover:border-corporate-red transition-colors flex items-center gap-3"
                            >
                                <span className="material-symbols-outlined text-corporate-red text-xl">{industry.icon}</span>
                                <span className="font-label-md text-label-sm font-semibold text-primary">{industry.label}</span>
                            </Link>
                        ) : (
                            <div
                                key={industry.label}
                                className="p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/50 hover:border-corporate-red transition-colors flex items-center gap-3"
                            >
                                <span className="material-symbols-outlined text-corporate-red text-xl">{industry.icon}</span>
                                <span className="font-label-md text-label-sm font-semibold text-primary">{industry.label}</span>
                            </div>
                        )))}
                </div>
            </div>
        </section>
    );
}