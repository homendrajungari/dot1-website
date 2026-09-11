const RETAIL_BROCHURE_PATH = "/assets/pdfs/DOT1_Member firm of Andersen Consultin_Retail Brochure.pdf";

export default function RetailBrochureSection() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
            <div className="rounded-2xl bg-gradient-to-br from-retail-dark via-retail-navy to-retail-slate p-6 sm:p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden border border-slate-700">
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-white/15">
                            <span className="material-symbols-outlined text-sm text-retail-red">description</span>
                            Andersen Consulting Member Firm Collateral
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-3">
                            DOT1 Member Firm Retail Practice Brochure
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Gain deep strategic insights into our verified SAP S/4HANA RISE cloud
                            migration frameworks, multi-system POS integration architectures, and
                            workforce optimization models for large retail networks.
                        </p>
                    </div>
                    <div className="flex-shrink-0 w-full md:w-auto">

                        <a href={RETAIL_BROCHURE_PATH}
                            download
                            className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-retail-red hover:bg-retail-burgundy text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-xl shadow-red-950/40 transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            <span className="material-symbols-outlined text-lg">download</span>
                            Download Retail Brochure
                        </a>
                    </div>
                </div>
            </div>
        </section >
    );
}