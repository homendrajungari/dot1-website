import { useState } from "react";

const BROCHURE_PATH = "/assets/pdfs/DOT1_Member firm of Andersen Consulting Media Brochure.pdf";

export default function BrochureSection() {
    const [downloadState, setDownloadState] = useState("idle"); // idle | preparing | ready

    const handleDownload = () => {
        if (downloadState !== "idle") return;

        setDownloadState("preparing");
        setTimeout(() => {
            setDownloadState("ready");
            setTimeout(() => {
                setDownloadState("idle");
            }, 2500);
        }, 900);
    };

    const buttonLabel = {
        idle: "DOWNLOAD BROCHURE",
        preparing: "PREPARING SPECIFICATION...",
        ready: "DOCUMENT READY (DOWNLOADING)",
    }[downloadState];

    return (
        <section id="practice-brochure" className="w-full py-16 lg:py-24 bg-surface">
            <div className="max-w-container-max mx-auto px-6 md:px-12 lg:px-margin-desktop">
                <div className="relative rounded-2xl bg-linear-to-r from-deep-navy to-primary-container text-white p-8 md:p-12 lg:p-16 overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute right-0 top-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-corporate-red/15 blur-3xl pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-secondary-fixed text-xs font-bold tracking-wider uppercase mb-4">
                                <span className="material-symbols-outlined text-sm">verified_user</span>
                                Andersen Consulting Member Firm
                            </div>
                            <h2 className="font-headline-xl text-2xl sm:text-3xl lg:text-headline-xl font-bold tracking-tight text-white mb-4">
                                DOT1 Member Firm of Andersen Consulting Media Practice Brochure
                            </h2>
                            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl leading-relaxed mb-6">
                                Gain comprehensive insights into our 25-year media consulting
                                methodology, functional architecture blueprints for Ad Craft
                                and SD Craft, and our verified PMO framework for SAP IS-Media
                                2027 migration readiness.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-6">
                                <div>
                                    <span className="block text-secondary-fixed font-bold text-xs uppercase tracking-wider">
                                        Format
                                    </span>
                                    <span className="text-sm text-white font-medium">
                                        Enterprise PDF (24 Pages)
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-secondary-fixed font-bold text-xs uppercase tracking-wider">
                                        Scope
                                    </span>
                                    <span className="text-sm text-white font-medium">
                                        Print, Broadcast &amp; Digital
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-secondary-fixed font-bold text-xs uppercase tracking-wider">
                                        Audience
                                    </span>
                                    <span className="text-sm text-white font-medium">
                                        CIOs, CTOs &amp; Operations Heads
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
                            <div className="w-full bg-white/5 border border-white/15 p-6 rounded-xl backdrop-blur-md">
                                <span className="block font-label-md text-xs uppercase tracking-wider text-primary-fixed-dim font-bold mb-2">
                                    Immediate Access
                                </span>
                                <p className="text-xs text-white/80 mb-4">
                                    Download the unredacted 2024 Practice Capability Deck &amp;
                                    Architecture Specification.
                                </p>
                                <a
                                    onClick={handleDownload}
                                    href={BROCHURE_PATH}
                                    download
                                    disabled={downloadState !== "idle"}
                                    className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg text-white font-label-md text-label-md tracking-wider font-bold transition-all shadow-md active:scale-95 ${downloadState === "ready" ? "bg-emerald-700" : "bg-corporate-red hover:bg-red-700"
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-xl">download</span>
                                    <span>{buttonLabel}</span>
                                </a>
                                <span className="block text-center text-[11px] text-white/50 mt-2.5">
                                    Confidential Enterprise Collateral | Instant PDF
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}