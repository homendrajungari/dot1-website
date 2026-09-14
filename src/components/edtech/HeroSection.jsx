export default function HeroSection({ data }) {
    return (
        <section className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-145 lg:min-h-160">
                {/* Left Content Column */}
                <div className="lg:col-span-6 z-10 flex flex-col justify-between p-8 sm:p-12 lg:p-14 bg-linear-to-br from-edtech-navy-950 via-edtech-navy-900 to-edtech-navy-850 text-white">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide text-amber-300">
                            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                            {data.eyebrow}
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                            {data.headingLine1} <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-sky-200 to-amber-200">
                                {data.headingLine2}
                            </span>
                        </h1>

                        <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                            <p>
                                {data.paragraphPre}
                                <strong className="text-white font-semibold">
                                    {data.paragraphStrong}
                                </strong>
                                {data.paragraphPost}
                            </p>
                            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                                {data.paragraphSecondary}
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10">
                        {data.stats.map((stat) => (
                            <div key={stat.label}>
                                <div
                                    className={`text-2xl sm:text-3xl font-black tracking-tight ${stat.colorClass}`}
                                >
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Visual Column */}
                <div className="lg:col-span-6 relative min-h-95 lg:min-h-full">
                    <img
                        src={data.image.src}
                        alt={data.image.alt}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-edtech-navy-950/80 via-transparent to-transparent lg:bg-linear-to-r lg:from-edtech-navy-950 lg:via-transparent lg:to-transparent"></div>

                    {/* Telemetry Badge */}
                    <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-md bg-[rgba(11,21,39,0.92)] backdrop-blur-lg rounded-2xl p-5 border border-white/15 shadow-2xl text-white">
                        <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                                <span className="material-symbols-outlined text-base text-sky-400">
                                    hub
                                </span>
                                <span>{data.telemetryBadge.title}</span>
                            </div>
                            <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-500/20 px-2 py-0.5 rounded">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>{" "}
                                {data.telemetryBadge.liveLabel}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                            {data.telemetryBadge.metrics.map((metric) => (
                                <div key={metric.label}>
                                    <span className="text-slate-400 block text-[11px]">
                                        {metric.label}
                                    </span>
                                    <span className={metric.valueClass}>{metric.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}