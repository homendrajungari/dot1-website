export default function RetailBreadcrumbBanner() {
    return (
        <section className="w-full pt-10 pb-6 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-retail-border pb-5">
                <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <span>Industries</span>
                    <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                    <span className="text-retail-red font-bold">Retail &amp; Consumer Commerce</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Certified SAP Gold Partner
                    </span>
                    <span className="hidden sm:inline-block text-slate-300">|</span>
                    <span className="hidden sm:inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm text-retail-red">verified</span>
                        Andersen Consulting Member Firm
                    </span>
                </div>
            </div>
        </section>
    );
}