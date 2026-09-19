export default function SecretariatContactCard() {
    return (
        <div className="bg-primary-container text-on-primary rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-widest text-slate-300">Corporate Compliance</span>
                <span className="material-symbols-outlined text-slate-400 text-lg">shield</span>
            </div>

            <div>
                <h2 className="text-base font-bold text-on-primary">DOT1 Solutions Corporate Secretariat</h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Accord Classic, Goregaon East, Mumbai – 400 063, Maharashtra, India.
                </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">

                <a href="mailto:info@dot1.in?subject=Privacy%20Statement%20Inquiry%20-%20DOT1%20Solutions"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-on-primary text-xs font-medium transition duration-200 border border-white/10"
                >
                    <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">mail</span>
                        info@dot1.in
                    </span>
                    <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                </a>

                <a href="tel:+919867756246"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium transition duration-200 border border-white/5"
                >
                    <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">call</span>
                        +91 98677 56246
                    </span>
                    <span className="text-[10px] text-slate-400">Headquarters Desk</span>
                </a>
            </div >
        </div >
    );
}