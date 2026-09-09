import { Link } from "react-router-dom";

export default function UkgCtaSection() {
    return (
        <section className="py-16 md:py-20 bg-brand-navy text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-800/40 p-8 sm:p-12 rounded-2xl border border-slate-700/60 backdrop-blur-sm">
                    <div className="space-y-2 max-w-2xl text-center md:text-left">
                        <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
                            Ready to optimize your workforce?
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                            Schedule a UKG Workforce Readiness Assessment
                        </h3>
                        <p className="text-sm sm:text-base text-slate-300">
                            Speak with our certified UKG and Enterprise Integration
                            specialists to evaluate your scheduling efficiency, compliance
                            risk, and device roadmap.
                        </p>
                    </div>

                    <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-brand-navy font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-teal-500/20"
                        >
                            Request Consultation
                        </Link>
                        <Link
                            to="/services"
                            className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold text-sm tracking-wide transition-all"
                        >
                            Explore All Services
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}