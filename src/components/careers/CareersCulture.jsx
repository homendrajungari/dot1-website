import { CULTURE_ITEMS } from "../../data/careersData";

export default function CareersCulture() {
    return (
        <section className="bg-linear-to-br from-slate-900 via-corporate-navy to-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl space-y-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        Life At DOT1 Solutions
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                        Curious Minds. Passionate Doers.
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        "When our people thrive, organizations achieve their fullest
                        potential." We balance technological precision with deep human
                        empathy, building an environment of trust, transparent
                        meritocracy, and continuous learning.
                    </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-6 pt-4">
                    {CULTURE_ITEMS.map((item) => (
                        <div
                            key={item.id}
                            className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-2"
                        >
                            <div className={item.iconWrapClass}>
                                <i className={item.icon} />
                            </div>
                            <h4 className="text-sm font-bold text-white">{item.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}