import { LIFECYCLE_PHASES } from "../../data/digitalTransformationData";

function PhaseCard({ phase }) {
    const isRed = phase.accent === "red";

    return (
        <div
            className={
                isRed
                    ? "relative z-10 p-6 rounded-2xl bg-[#fbf8fc] border border-slate-200/90 hover:border-brand-red hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
                    : "relative z-10 p-6 rounded-2xl bg-[#fbf8fc] border border-slate-200/90 hover:border-brand-blue hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
            }
        >
            <div>
                <div className="flex items-center justify-between mb-5">
                    <span
                        className={`text-[11px] font-extrabold uppercase tracking-widest font-mono ${isRed ? "text-brand-red" : "text-slate-400"
                            }`}
                    >
                        Phase {phase.id}
                    </span>
                    <span
                        className={
                            isRed
                                ? "w-9 h-9 rounded-xl bg-red-50 border border-red-200 text-brand-red text-xs font-black font-mono flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors"
                                : "w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-brand-blue text-xs font-black font-mono flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-colors"
                        }
                    >
                        {phase.id}
                    </span>
                </div>

                <h3
                    className={`text-lg font-black text-brand-navy mb-2.5 tracking-tight transition-colors ${isRed ? "group-hover:text-brand-red" : "group-hover:text-brand-blue"
                        }`}
                >
                    {phase.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-body mb-4">
                    {phase.description}
                </p>

                <ul className="space-y-2 text-xs text-slate-500 font-medium">
                    {phase.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${isRed ? "bg-brand-red" : "bg-brand-blue"}`} />
                            {bullet}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/70">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    Deliverable
                </div>
                <div className={`text-xs font-bold mt-0.5 ${isRed ? "text-brand-red" : "text-brand-blue"}`}>
                    {phase.deliverable}
                </div>
            </div>
        </div>
    );
}

export default function LifecycleSection() {
    return (
        <section className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 bg-white border-b border-slate-200/80 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-blue font-mono">
                        Disciplined Methodology
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy tracking-tight mt-2">
                        The DOT1 Transformation &amp; Cloud Lifecycle
                    </h2>
                    <div className="w-16 h-1 bg-brand-red mx-auto mt-4 mb-4" />
                    <p className="text-sm sm:text-base text-slate-600 font-body max-w-2xl mx-auto">
                        A disciplined, milestone-driven framework engineered to turn complex legacy systems into agile, high-performing digital environments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    <div className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] bg-slate-200 z-0" />
                    {LIFECYCLE_PHASES.map((phase) => (
                        <PhaseCard key={phase.id} phase={phase} />
                    ))}
                </div>
            </div>
        </section>
    );
}