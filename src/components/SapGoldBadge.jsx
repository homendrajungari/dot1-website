import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function SapGoldBadge({ contactOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Close this badge's own popover whenever Contact opens
  useEffect(() => {
    if (contactOpen) setIsOpen(false);
  }, [contactOpen]);

  return (
    <aside
      ref={wrapperRef}
      className={`fixed right-6 z-[990] select-auto animate-pop-in bottom-20 sm:bottom-24 transition-all duration-300 ${
        contactOpen ? "opacity-40 scale-95 pointer-events-none z-[10]" : "opacity-100 scale-100"
      }`}
    >
      {/* Expanded Card */}
      <div
        className={`absolute right-0 bottom-full mb-3 w-[330px] sm:w-[370px] max-w-[calc(100vw-2rem)] glass-surface  rounded-2xl shadow-popover p-5 text-white transition-all duration-300 origin-bottom-right z-50 transform ${
          isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex items-start justify-between border-b border-slate-700/60 pb-3 mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008FD3] to-[#005B94] p-1.5 flex items-center justify-center shadow-md">
              <svg className="w-full h-full text-white" viewBox="0 0 72 36" fill="currentColor">
                <path d="M27.2 0H0v36h27.2c10 0 17.6-6.6 17.6-18S37.2 0 27.2 0zm-5.7 26.6H9.1V9.4h12.4c4.6 0 8.1 3.2 8.1 8.6s-3.5 8.6-8.1 8.6zM72 0H44.8v36H72c10 0 17.6-6.6 17.6-18S82 0 72 0zm-5.7 26.6H53.9V9.4h12.4c4.6 0 8.1 3.2 8.1 8.6s-3.5 8.6-8.1 8.6z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">
                  SAP Gold Partner
                </span>
                <span className="px-1.5 py-0.2 text-[10px] font-semibold bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">
                  Verified
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Global Enterprise Transformation</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close credentials details"
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-lg leading-none">close</span>
          </button>
        </div>

        <div className="space-y-2.5 mb-4">
          <div className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-medium">SAP S/4HANA Cloud &amp; Migration</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Certified</span>
          </div>

          <div className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-medium">BTP, Integrations &amp; Bolt-ons</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Specialized</span>
          </div>

          <div className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-medium">Enterprise Support &amp; AMS</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Global Tier</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <span className="material-symbols-outlined text-amber-400 text-sm">verified</span>
            <span>Official Member Status</span>
          </div>
          <Link
            to="/services/sap"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 hover:underline transition-all"
          >
            Explore SAP Practice
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Small round icon trigger */}
      <div className="relative group">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500/30 via-badge-accentRed/20 to-sky-500/20 blur-md opacity-70 group-hover:opacity-100 transition duration-500 group-hover:scale-105 pointer-events-none" />

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label="SAP Gold Partner credentials"
          title="Click to view official SAP Gold Partner credentials"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen((open) => !open);
          }}
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full glass-surface gold-gradient-border flex items-center justify-center shadow-premium-float hover:shadow-gold-glow transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-amber-400/60 overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shimmer pointer-events-none" />

          {isOpen ? (
            <span className="material-symbols-outlined text-white text-lg">close</span>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <span className="text-[8px] sm:text-[9px] font-black text-[#008FD3] leading-none tracking-tight font-display">
                SAP
              </span>
              <span className="material-symbols-outlined text-amber-400 text-[12px] sm:text-[13px] leading-none">
                workspace_premium
              </span>
            </div>
          )}

          <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-amber-400 border-2 border-[#091322] shadow-sm animate-pulse-slow" />
        </button>

        {!isOpen && (
          <div className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-slate-900/95 border border-slate-700/80 text-[11px] font-medium text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
            SAP Gold Partner
          </div>
        )}
      </div>
    </aside>
  );
}