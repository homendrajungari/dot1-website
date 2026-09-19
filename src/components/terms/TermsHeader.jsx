export default function TermsHeader() {
    return (
        <header className="relative rounded-xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12 mb-12 shadow-[0px_4px_20px_rgba(15,31,61,0.05)] overflow-hidden">
            {/* Tailwind v4: bg-gradient-to-r → bg-linear-to-r */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-corporate-red via-primary-container to-primary"></div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="space-y-4 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm tracking-wide">
                            <span
                                className="material-symbols-outlined text-[14px]"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                                gavel
                            </span>
                            Institutional Governance
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-muted text-on-surface-variant border border-outline-variant font-label-sm text-label-sm">
                            <span className="material-symbols-outlined text-[14px]">verified</span>
                            Official Legal Repository
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                            Static Document v2.4
                        </span>
                    </div>

                    <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px]">
                        General Terms and Conditions
                    </h1>

                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                        Institutional Governance, IP Framework &amp; Statutory Compliance for Enterprise Engagements
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 p-5 rounded-lg bg-surface-muted border border-outline-variant/60 min-w-[280px]">
                    <div>
                        <div className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Jurisdictional Seat</div>
                        <div className="font-label-md text-label-md text-primary font-semibold mt-0.5">Republic of India (Bengaluru)</div>
                    </div>
                    <div className="border-t border-outline-variant/40 pt-2">
                        <div className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Statutory Status</div>
                        <div className="font-label-md text-label-md text-corporate-red font-semibold mt-0.5">Effective 2025 | Master Terms</div>
                    </div>
                </div>
            </div>
        </header>
    );
}