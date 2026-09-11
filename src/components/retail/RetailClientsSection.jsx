import { RETAIL_CLIENTS } from "../../data/retailData";
import sapphireLogo from "../../assets/img/retail/Sapphire.png";
import schreiberLogo from "../../assets/img/retail/Schreiber.png";
import parleLogo from "../../assets/img/retail/Parle.png";

const LOGO_MAP = {
    sapphire: sapphireLogo,
    schreiber: schreiberLogo,
    parle: parleLogo,
};

export default function RetailClientsSection() {
    return (
        <section className="w-full bg-gradient-to-b from-retail-dark to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-12 mb-20 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-96 h-96 bg-retail-blue/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-retail-red/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-800 pb-8">
                    <div>
                        <span className="text-retail-red font-bold text-xs uppercase tracking-widest block mb-2">
                            Proven Track Record
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display">
                            Our Flagship Retail &amp; FMCG Clients
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
                            Scalable enterprise implementations delivering tangible ROI across
                            quick-service restaurant networks, multinational dairy conglomerates,
                            and iconic food manufacturing leaders.
                        </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs font-medium text-slate-400 bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 self-start md:self-auto">
                        <span className="material-symbols-outlined text-retail-gold text-base">
                            workspace_premium
                        </span>
                        Verified Production Deployments
                    </div>
                </div>

                {/* Client Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {RETAIL_CLIENTS.map((client) => (
                        <div
                            key={client.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                        >
                            {/* Logo Banner */}
                            <div className="w-full h-32 bg-white flex items-center justify-center p-5 border-b border-slate-200 relative">
                                <img
                                    src={LOGO_MAP[client.id]}
                                    alt={client.logoAlt}
                                    className="h-16 w-auto max-w-[80%] object-contain"
                                />
                                <span
                                    className={`absolute top-3 right-3 text-[10px] font-bold uppercase px-2 py-0.5 rounded ${client.badgeClass}`}
                                >
                                    {client.badge}
                                </span>
                            </div>

                            {/* Content Body */}
                            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between text-slate-900">
                                <div>
                                    <h3 className="text-lg font-bold text-retail-navy mb-2 font-display">
                                        {client.name}
                                    </h3>
                                    <p className="text-xs text-slate-700 leading-relaxed mb-5">
                                        {client.description}
                                    </p>
                                </div>

                                {/* Scope of Engagement */}
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-2">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-retail-red uppercase tracking-wider mb-2">
                                        <span className="material-symbols-outlined text-sm">{client.scopeIcon}</span>
                                        {client.scopeLabel}
                                    </div>
                                    <p className="text-xs text-slate-800 leading-relaxed">
                                        <strong>{client.scopeLead}</strong> {client.scopeBody}
                                    </p>
                                    <div className="mt-3 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-semibold">
                                        <span className={`flex items-center gap-1 ${client.footerLeftClass}`}>
                                            <span
                                                className={`material-symbols-outlined text-[13px] ${client.footerLeftIconClass || ""}`}
                                            >
                                                {client.footerLeftIcon}
                                            </span>
                                            {client.footerLeft}
                                        </span>
                                        <span className={client.footerRightClass}>{client.footerRight}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}