import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function FloatingContact({ isOpen, setIsOpen }) {
    const wrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [setIsOpen]);

    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") setIsOpen(false);
        }
        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [setIsOpen]);

    return (
        <div
            ref={wrapperRef}
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto select-none"
        >
            {/* Expanded Card */}
            {isOpen && (
                <div className="z-1000 w-[calc(100vw-2rem)] max-w-sm sm:w-95 mb-3 transition-all duration-300 transform origin-bottom-right opacity-100 scale-100 glass-panel rounded-2xl border border-slate-700/70 shadow-2xl overflow-hidden bg-slate-900/95 backdrop-blur-xl">
                    <div className="relative  via-brand-surface  p-5 border-b border-white/10">
                        <div className="flex items-start justify-between">
                            <div className="space-y-1">
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/20">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    Advisory Online
                                </div>
                                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2 pt-1">
                                    <span>DOT1 Solutions</span>
                                </h3>
                                <p className="text-xs text-slate-300">
                                    Collaborating with <span className="text-amber-400 font-medium">Andersen Consulting</span>
                                </p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
                                aria-label="Close popover"
                            >
                                <i className="fa-solid fa-xmark text-lg" />
                            </button>
                        </div>
                    </div>

                    <div className="p-5 space-y-4 text-sm text-slate-200">
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Accelerate enterprise ERP modernization, digital transformation, and SAP advisory with our
                            specialized industry consultants.
                        </p>

                        <div className="space-y-2.5">

                            <a href="mailto:connect@dot1.in"
                                className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-red-500/40 transition-all group"
                            >
                                <div className="w-8 h-8 rounded-lg bg-red-600/10 text-red-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all">
                                    <i className="fa-solid fa-envelope text-xs" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-[11px] font-medium text-slate-400">Direct Email</div>
                                    <div className="text-xs font-semibold text-white truncate">connect@dot1.in</div>
                                </div>
                                <i className="fa-solid fa-chevron-right text-[10px] text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                            </a>


                            <a href="tel:+919867756246"
                                className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-red-500/40 transition-all group"
                            >
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                                    <i className="fa-solid fa-phone text-xs" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-[11px] font-medium text-slate-400">Global Hotline</div>
                                    <div className="text-xs font-semibold text-white truncate">+91 98677 56246</div>
                                </div>
                                <span className="text-[10px] text-slate-400 bg-slate-700/50 px-1.5 py-0.5 rounded font-mono">
                                    IST
                                </span>
                            </a>
                        </div>

                        <div className="pt-1 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                            <span className="flex items-center gap-1.5">
                                <i className="fa-solid fa-location-dot text-red-400 text-xs" /> Hubs:
                            </span>
                            <div className="flex items-center gap-2 font-medium text-slate-300">
                                <span>Mumbai (HQ)</span>
                                <span className="text-slate-600">•</span>
                                <span>Bangalore</span>
                                <span className="text-slate-600">•</span>
                                <span>Delhi</span>
                            </div>
                        </div>

                        <Link
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-medium text-xs tracking-wide shadow-lg shadow-red-900/30 transition-all duration-200 active:scale-[0.98]"
                        >
                            <span>Schedule Consultation / Full Inquiry</span>
                            <i className="fa-solid fa-arrow-right text-[11px]" />
                        </Link>
                    </div>
                </div>
            )
            }

            {/* Small round icon trigger */}
            <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-linear-to-r from-red-600 to-amber-600 opacity-60 blur-md group-hover:opacity-100 transition duration-300 animate-pulse" />
                <button
                    onClick={() => setIsOpen((open) => !open)}
                    aria-expanded={isOpen}
                    aria-label="Contact us"
                    className="contact-btn relative w-12 h-12 sm:w-14 sm:h-14 rounded-full glass-btn flex items-center justify-center transition-all duration-300 ease-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500/50 group-hover:scale-105"
                >
                    <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-comments"} text-red-400 text-base sm:text-lg`} />
                </button>

                {/* Hover label (desktop only) */}
                <div className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700/70 text-xs font-medium text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
                    Contact Us
                </div>
            </div>
        </div >
    );
}