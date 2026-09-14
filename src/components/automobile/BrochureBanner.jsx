import { BROCHURE_INFO } from "../../data/automobileData";

export default function BrochureBanner() {
    return (
        <section className="rounded-2xl bg-deep-navy text-white p-8 md:p-12 relative overflow-hidden border border-outline-variant/20 shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="space-y-3 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-white font-label-sm text-label-sm font-semibold tracking-wider uppercase border border-white/20">
                        {BROCHURE_INFO.eyebrow}
                    </div>
                    <h3 className="font-headline-lg text-headline-lg font-bold text-white tracking-tight">
                        {BROCHURE_INFO.title}
                    </h3>
                    <p className="font-body-md text-body-md text-surface-variant">
                        {BROCHURE_INFO.description}
                    </p>
                </div>
                <div className="shrink-0">

                    <a className="inline-flex items-center gap-3 px-6 py-3.5 rounded bg-corporate-red text-white hover:bg-red-700 transition-colors font-label-md text-label-md font-semibold tracking-wider uppercase shadow-md active:scale-95 duration-150"
                        href={BROCHURE_INFO.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                    >
                        <span className="material-symbols-outlined text-lg">download</span>
                        <span>{BROCHURE_INFO.ctaLabel}</span>
                    </a>
                </div>
            </div>

            {/* Subtle background graphic treatment */}
            <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-white/5 pointer-events-none blur-2xl"></div>
        </section >
    );
}