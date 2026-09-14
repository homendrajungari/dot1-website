export default function PracticePillars({ heading, pillars }) {
    return (
        <section className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
                <div className="text-xs font-bold tracking-widest text-corporate-blue uppercase">
                    {heading.eyebrow}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-edtech-navy-850 tracking-tight">
                    {heading.title}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {heading.description}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {pillars.map((pillar) => (
                    <PillarCard key={pillar.title} pillar={pillar} />
                ))}
            </div>
        </section>
    );
}

function PillarCard({ pillar }) {
    return (
        <div className="bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all space-y-4 group">
            <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-colors ${pillar.iconWrapClass}`}
            >
                <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-edtech-navy-850">
                {pillar.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
                {pillar.description}
            </p>
            <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                {pillar.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-emerald-600 text-base">
                            check_circle
                        </span>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}