export default function ClientEngagements({ heading, clients }) {
    return (
        <section className="rounded-3xl bg-linear-to-b from-edtech-navy-950 via-edtech-navy-900 to-[#0c182c] text-white p-5 sm:p-10 lg:p-14 border border-edtech-navy-800 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 sm:-top-32 sm:-right-32 sm:w-96 sm:h-96 rounded-full bg-corporate-blue/10 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-72 h-72 sm:-bottom-32 sm:-left-32 sm:w-96 sm:h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-8 sm:space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-5 sm:pb-6 border-b border-white/10">
                    <div className="space-y-2">
                        <div className="text-[11px] sm:text-xs font-bold tracking-widest text-amber-400 uppercase">
                            {heading.eyebrow}
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                            {heading.title}
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
                            {heading.description}
                        </p>
                    </div>
                    <div className="self-start md:self-auto w-fit flex items-center gap-2 text-[11px] sm:text-xs font-medium text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl backdrop-blur-md whitespace-nowrap">
                        <span className="material-symbols-outlined text-base text-amber-400 shrink-0">
                            verified
                        </span>
                        <span>{heading.badge}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
                    {clients.map((client) => (
                        <ClientCard key={client.id} client={client} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ClientCard({ client }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200 text-slate-900 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
            <div>
                <div className="w-full h-34 sm:h-36 md:h-40 bg-slate-50 rounded-t-2xl border-b border-slate-200 p-5 sm:p-7 flex items-center justify-center relative overflow-hidden">
                    <img
                        src={client.logo}
                        alt={client.logoAlt}
                        className="h-20 sm:h-28 md:h-32 w-auto max-w-[85%] sm:max-w-[88%] object-contain mx-auto"
                        loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 flex flex-col items-end gap-1">
                        <span
                            className={`inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold text-white uppercase tracking-wider shadow-sm whitespace-nowrap ${client.badgeClass}`}
                        >
                            {client.badgeLabel}
                        </span>
                        <span className="text-[8px] sm:text-[10px] font-semibold text-slate-600 whitespace-nowrap">
                            {client.subBadge}
                        </span>
                    </div>
                </div>

                <div className="p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-edtech-navy-850 mb-2">
                            {client.name}
                        </h3>
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                            {client.description}
                        </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200/80 space-y-3">
                        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-corporate-red">
                            <span className="material-symbols-outlined text-base shrink-0">
                                {client.scopeIcon}
                            </span>
                            <span>Scope of Engagement</span>
                        </div>
                        <h4 className="text-sm font-bold text-edtech-navy-850">
                            {client.scopeTitle}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {client.scopeDescription}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}