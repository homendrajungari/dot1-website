export default function BrochureBanner({ data }) {
    return (
        <section className="rounded-3xl bg-edtech-navy-950 p-8 sm:p-10 lg:p-12 text-white border border-edtech-navy-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 bg-white/10 px-3 py-1 rounded-md">
                    <span className="material-symbols-outlined text-sm text-corporate-red">
                        description
                    </span>
                    {data.tagLabel}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {data.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {data.description}
                </p>
            </div>

            <div className="w-full md:w-auto shrink-0">

                <a href={data.pdfPath}
                    download
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-corporate-red hover:bg-red-700 text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-red-900/40 w-full sm:w-auto"
                >
                    <span className="material-symbols-outlined text-xl">download</span>
                    <span>{data.ctaLabel}</span>
                </a>
            </div>
        </section >
    );
}