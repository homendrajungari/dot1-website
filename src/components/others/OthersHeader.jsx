import { CERTIFICATIONS } from "../../data/othersData";

export default function OthersHeader() {
    return (
        <header className="mb-8">
            {/* Breadcrumb + certification badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm flex-wrap">
                    <span>INDUSTRIES</span>
                    <span className="text-outline">/</span>
                    <span className="text-primary font-semibold tracking-wide">
                        INFRASTRUCTURE, ENERGY, PORTS &amp; DIVERSIFIED ENTERPRISES (OTHERS)
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {CERTIFICATIONS.map((cert) => (
                        <span
                            key={cert.label}
                            className={
                                cert.variant === "outline"
                                    ? "inline-flex items-center gap-1.5 px-3 py-1 bg-surface-muted text-primary border border-outline-variant font-label-sm text-label-sm font-semibold rounded"
                                    : "inline-flex items-center gap-1.5 px-3 py-1 bg-primary text-white font-label-sm text-label-sm font-medium rounded"
                            }
                        >
                            {cert.variant === "outline" && (
                                <span className="w-2 h-2 rounded-full bg-secondary" />
                            )}
                            {cert.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* Headline + intro + strategic value box */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                    <h1 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary font-bold tracking-tight">
                        Powering Critical Infrastructure, Global Ports &amp; Energy Networks
                    </h1>
                    <div className="mt-6 space-y-4 text-on-surface-variant font-body-md text-body-md leading-relaxed">
                        <p>
                            Organizations across sectors such as infrastructure, energy,
                            ports, and industrial services face complex operational,
                            regulatory, and market challenges. From optimizing large-scale
                            projects and supply chains to ensuring operational efficiency
                            and compliance, these companies require robust solutions to
                            stay competitive and drive growth.
                        </p>
                        <p>
                            DOT1's solutions help organizations streamline processes,
                            enhance visibility across operations, and gain actionable
                            insights for better decision-making. By leveraging these
                            capabilities, businesses can improve efficiency, strengthen
                            stakeholder engagement, and unlock new opportunities across
                            diverse industrial and infrastructure sectors.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-5 bg-surface-muted p-6 md:p-8 rounded border border-outline-variant">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="material-symbols-outlined text-corporate-red">
                            verified
                        </span>
                        <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">
                            Execution Methodology
                        </span>
                    </div>
                    <p className="font-headline-lg text-headline-lg text-primary font-semibold tracking-tight mb-2">
                        Advise. Deliver. Optimize.
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                        Institutional frameworks engineered to transform high-stakes
                        capital investments into scalable, auditable enterprise
                        ecosystems across India, Latin America, and Europe.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant text-on-surface">
                        <div>
                            <span className="block font-label-sm text-label-sm text-outline uppercase font-semibold">
                                Governance
                            </span>
                            <span className="font-body-md text-body-md font-semibold text-primary">
                                Zero-Defect Audit
                            </span>
                        </div>
                        <div>
                            <span className="block font-label-sm text-label-sm text-outline uppercase font-semibold">
                                Architecture
                            </span>
                            <span className="font-body-md text-body-md font-semibold text-primary">
                                Multi-Tenant Cloud
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}