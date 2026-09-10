import { Link } from "react-router-dom";
import { HERO_METRICS } from "../../data/digitalTransformationData";

export default function DigitalTransformationHero() {
    return (
        <header className="relative w-full border-b border-slate-200/90 editorial-grid pt-8 pb-14 sm:pb-20 lg:pb-24 px-4 sm:px-8 lg:px-14">
            {/* Decorative ambient gradient pools */}
            <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-blue-100/60 via-indigo-50/20 to-transparent rounded-full blur-3xl pointer-events-none -mr-40 -mt-20" />
            <div className="absolute bottom-0 left-1/4 w-[380px] h-[220px] bg-gradient-to-tr from-rose-100/40 via-transparent to-transparent rounded-full blur-2xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                
                {/* Two-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left: title & thesis */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-red">
                            <span className="w-8 h-[2px] bg-brand-red" />
                            Enterprise Modernization Blueprint
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-navy tracking-tight leading-[1.08]">
                            Digital Transformation <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-navy via-brand-blue to-slate-800">
                                &amp; Cloud Computing
                            </span>
                        </h1>

                        <div className="w-20 h-1 bg-brand-red" />

                        <p className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed font-body max-w-2xl">
                            Architecting secure, resilient, and fully optimized 24×7 enterprise architectures across leading hyperscalers and SAP Cloud environments.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">

                            <a className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-brand-navy hover:bg-brand-midnight text-white text-xs font-bold tracking-wide uppercase shadow-sm transition-all duration-200 group"
                                href="#cloud-computing"
                            >
                                <span className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
                                <span>Pillar 01: Cloud Infrastructure</span>
                                <span className="material-symbols-outlined text-sm text-blue-300 group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </span>
                            </a>

                            <a className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-white border border-slate-300 hover:border-brand-red text-slate-800 hover:text-brand-red text-xs font-bold tracking-wide uppercase shadow-sm transition-all duration-200 group"
                                href="#digital-transformation"
                            >
                                <span className="w-2 h-2 rounded-full bg-brand-red group-hover:scale-125 transition-transform" />
                                <span>Pillar 02: Strategic Transformation</span>
                                <span className="material-symbols-outlined text-sm text-slate-400 group-hover:text-brand-red group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Right: executive metric sheet */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-brand-red/10 to-transparent rounded-bl-full pointer-events-none" />

                            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                                        Executive Summary
                                    </span>
                                    <h3 className="text-base font-extrabold text-brand-navy">Architectural Assurance</h3>
                                </div>
                                <div className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono font-bold text-slate-700">
                                    DOT1 VERIFIED
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {HERO_METRICS.map((metric) => (
                                    <div key={metric.label} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
                                        <div className={`text-2xl sm:text-3xl font-black ${metric.valueColor}`}>
                                            {metric.value}
                                        </div>
                                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1 font-body">
                                            {metric.label}
                                        </div>
                                        <p className="text-[11px] text-slate-500 mt-1 leading-snug">{metric.description}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                                <span className="flex items-center gap-1.5 font-medium">
                                    <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
                                    Compliant Cloud Governance
                                </span>
                                <span className="font-mono text-[11px] text-slate-400">ISO • SOC2 • SAP Aligned</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </header >
    );
}