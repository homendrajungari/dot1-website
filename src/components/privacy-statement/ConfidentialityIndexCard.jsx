import { CONFIDENTIALITY_INDEX } from "../../data/privacyData";

export default function ConfidentialityIndexCard() {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-slate-700">
                <span className="material-symbols-outlined text-corporate-red text-xl">gavel</span>
                Confidentiality Index
            </div>

            <nav className="space-y-2 text-sm">
                {CONFIDENTIALITY_INDEX.map((item) => (

                    <a key={item.id}
                        href={`#${item.id}`}
                        className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200"
                    >
                        <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-corporate-red pt-0.5">
                            {item.number}
                        </span>
                        <div>
                            <div className="font-semibold text-on-surface group-hover:text-corporate-red transition-colors">
                                {item.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                        </div>
                    </a>
                ))}
            </nav>

            <div className="pt-4 border-t border-slate-100">
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 flex items-start gap-3">
                    <span className="material-symbols-outlined text-amber-700 text-lg shrink-0 mt-0.5">warning</span>
                    <p className="text-xs text-amber-900 leading-relaxed font-medium">
                        Release of this document or methodologies for purposes outside evaluation is strictly prohibited.
                    </p>
                </div>
            </div>
        </div >
    );
}