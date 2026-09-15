import { GLOBAL_REGIONS } from "../../data/aboutData";

export default function GlobalDeliverySnapshot() {
    return (
        <section className="w-full py-20 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto">
            <div className="rounded-2xl institutional-gradient text-on-primary p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"
                />
                <div className="relative z-10">
                    <div className="max-w-3xl mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-on-primary/10 border border-on-primary/20 text-secondary-fixed font-label-md text-label-md mb-3">
                            <span className="material-symbols-outlined text-sm">public</span>
                            <span>WORLDWIDE REACH</span>
                        </div>
                        <h2 className="font-headline-xl text-headline-xl font-bold tracking-tight text-on-primary">
                            Global Delivery Capability Snapshot
                        </h2>
                        <p className="font-body-lg text-body-lg text-primary-fixed-dim mt-2">
                            Coordinated cross-region execution delivering consistent quality, round-the-clock continuity, and
                            deep localized compliance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {GLOBAL_REGIONS.map((region) => (
                            <div key={region.name} className="p-6 rounded-xl bg-primary-container/80 border border-on-primary/15 backdrop-blur-sm">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${region.iconBg} ${region.iconColor}`}>
                                    <span className="material-symbols-outlined">{region.icon}</span>
                                </div>
                                <span className="font-label-sm text-label-sm text-secondary-fixed font-bold uppercase tracking-wider">
                                    {region.eyebrow}
                                </span>
                                <h4 className="font-headline-lg text-headline-lg-mobile text-on-primary font-bold mt-1">{region.name}</h4>
                                <p className="font-body-md text-body-md text-on-primary-container mt-2">{region.description}</p>
                                <div className="mt-4 pt-3 border-t border-on-primary/10 flex items-center justify-between text-xs text-primary-fixed-dim">
                                    <span>{region.footerLabel}</span>
                                    <span className="font-semibold text-on-primary">{region.footerValue}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 pt-6 border-t border-on-primary/15 flex flex-col sm:flex-row items-center justify-between text-sm text-on-primary-container gap-4">
                        <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Global Execution Model: Seamless Follow-the-Sun Governance</span>
                        </div>
                        <div className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider">
                            Andersen Consulting Member Firm • Since February 2025
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}