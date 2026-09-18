import { CAREERS_STATS } from "../../data/careersData";

export default function CareersStats() {
    return (
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {CAREERS_STATS.map((stat) => (
                <div
                    key={stat.id}
                    className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all"
                >
                    <div className="text-3xl sm:text-4xl font-extrabold text-corporate-navy tracking-tight font-mono">
                        {stat.value}
                    </div>
                    <div className={stat.labelClass}>{stat.label}</div>
                    <p className="text-xs text-slate-500 mt-2">{stat.description}</p>
                </div>
            ))}
        </section>
    );
}