import { CLOUD_VALUE_CARDS } from "../../data/digitalTransformationData";
import cloud from "../../assets/img/cloud.jpeg"

function ValueCard({ card }) {
    const isBlue = card.accent === "blue";

    return (
        <div
            className={
                isBlue
                    ? "p-5 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-brand-blue hover:shadow-md transition-all"
                    : "p-5 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-brand-red hover:shadow-md transition-all"
            }
        >
            <div className="flex items-center justify-between mb-3">
                <span
                    className={
                        isBlue
                            ? "w-8 h-8 rounded-lg bg-blue-100 text-brand-blue flex items-center justify-center font-extrabold text-xs font-mono"
                            : "w-8 h-8 rounded-lg bg-red-100 text-brand-red flex items-center justify-center font-extrabold text-xs font-mono"
                    }
                >
                    {card.id}
                </span>
                <span className={`material-symbols-outlined text-lg ${isBlue ? "text-brand-blue" : "text-brand-red"}`}>
                    {card.icon}
                </span>
            </div>
            <h3 className="font-extrabold text-brand-navy text-sm mb-1.5">{card.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-body">{card.description}</p>
        </div>
    );
}

export default function CloudComputingSection() {
    return (
        <section
            id="cloud-computing"
            className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 bg-white border-b border-slate-200/80"
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-blue mb-2 font-mono">
                            <span className="w-6 h-[2px] bg-brand-blue" />
                            Pillar 01 • Cloud Infrastructure Advisory
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy tracking-tight">
                            Why Choose DOT1 as Your Cloud Consultant?
                        </h2>
                    </div>
                    <div className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400 bg-slate-100 px-3 py-1.5 rounded self-start md:self-end">
                        HYPERSCALER FLUENCY
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Image frame */}
                    <div className="lg:col-span-6 order-2 lg:order-1">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-300/80 bg-slate-950 group">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
                            <img
                                alt="DOT1 Enterprise Multi-Cloud and Hybrid Infrastructure Architecture"
                                className="w-full h-[360px] sm:h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                loading="lazy"
                                src={cloud}
                            />

                            <div className="absolute top-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                                <div className="flex items-center gap-2">
                                    <span className="hud-backdrop px-3 py-1.5 rounded-md text-[11px] font-bold text-white bg-slate-900/80 border border-white/20 shadow">
                                        AWS &amp; Hyperscaler Ready
                                    </span>
                                    <span className="hud-backdrop px-3 py-1.5 rounded-md text-[11px] font-bold text-white bg-blue-600/80 border border-blue-400/40 shadow">
                                        24×7 High Availability
                                    </span>
                                </div>
                                <div className="hud-backdrop px-2.5 py-1 rounded text-[10px] font-mono text-cyan-300 bg-slate-950/70 border border-cyan-500/30">
                                    LATENCY &lt; 5MS
                                </div>
                            </div>

                            <div className="absolute bottom-5 left-5 right-5 z-20 text-white">
                                <div className="p-4 rounded-xl hud-backdrop bg-slate-950/75 border border-white/15">
                                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-semibold mb-1">
                                        <span>Architecture Standard</span>
                                        <span>Multi-Region Topography</span>
                                    </div>
                                    <p className="text-xs sm:text-sm font-medium leading-snug text-slate-100">
                                        Resilient Multi-Cloud Topography: Automated failover, continuous compliance, and zero-downtime workload orchestration.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Narrative & value cards */}
                    <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                        <div className="space-y-4">
                            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-body">
                                <strong className="text-slate-950 font-bold">DOT1 has deep expertise</strong> in understanding specific customer requirements before they embark on their cloud journey. We justify the business case for adoption, accelerate migration timelines, and deliver a seamless transition to optimize resources for a resilient 24×7 digital enterprise.
                            </p>
                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body">
                                With proven delivery experience across all major hyperscalers—including Amazon Web Services (AWS)—DOT1 supports modern enterprises across public, private, and hybrid cloud infrastructures, guaranteeing enterprise-grade security, scalability, and predictable performance.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {CLOUD_VALUE_CARDS.map((card) => (
                                <ValueCard key={card.id} card={card} />
                            ))}
                        </div>

                        <div className="p-4 rounded-xl bg-slate-100/70 border-l-4 border-brand-blue text-xs text-slate-700 leading-relaxed space-y-1">
                            <div className="font-bold text-slate-900 tracking-wide uppercase text-[10px] font-mono">
                                Architectural Tenet
                            </div>
                            <div>
                                Hyperscaler Fluency: Sovereign datacenter protection paired with high-concurrency cloud availability for mission-critical core workloads.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}