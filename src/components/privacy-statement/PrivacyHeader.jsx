export default function PrivacyHeader() {
    return (
        <header className="relative bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-10 mb-8 md:mb-10 overflow-hidden">
            {/* Tailwind v4: bg-gradient-to-r → bg-linear-to-r; hex swapped for the existing tokens they exactly match */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary-container via-corporate-red to-primary-container"></div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-2.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono tracking-wide uppercase text-slate-500">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Corporate Governance
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-600">
                            <span className="material-symbols-outlined text-[15px] text-slate-400">verified_user</span>
                            Statutory Disclosure
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-600">Document Ref: PS-DOT1-CORP</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary-container">
                        Privacy Statement
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                        Proprietary Information, Confidentiality Protocols &amp; Institutional Evaluation Governance
                    </p>
                </div>

                <div className="shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 w-full md:w-72">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">Entity Jurisdiction</div>
                    <div className="text-sm font-bold text-primary-container mb-3">DOT1 Solutions Pvt. Ltd.</div>

                    <div className="space-y-1.5 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Status:</span>
                            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">Legally Active</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Application:</span>
                            <span className="font-medium text-slate-700">Proposal &amp; Master Scope</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}