import { useState } from "react";
import { CLIENT_FILTERS, CLIENTS } from "../../data/mediaEntertainmentData";
import ClientDossierModal from "./ClientDossierModal";

export default function ClientEngagementsSection() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [selectedClientId, setSelectedClientId] = useState(null);

    const visibleClients =
        activeFilter === "all"
            ? CLIENTS
            : CLIENTS.filter((client) => client.category === activeFilter);

    const selectedClient = CLIENTS.find((c) => c.id === selectedClientId) || null;

    return (
        <section
            id="flagship-clients"
            className="w-full py-16 lg:py-24 bg-surface border-b border-outline-variant/60"
        >
            <div className="max-w-container-max mx-auto px-6 md:px-12 lg:px-margin-desktop">
                {/* Header & Category Filters */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 pb-6 border-b border-outline-variant/60">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-corporate-red/10 text-corporate-red font-label-sm text-label-sm font-bold rounded">
                                PROVEN TRACK RECORD
                            </span>
                            <span className="text-on-surface-variant text-xs font-medium">
                                Verified Enterprise Deployments
                            </span>
                        </div>
                        <h2 className="font-headline-xl text-3xl md:text-headline-xl text-primary font-bold tracking-tight">
                            Flagship Media Engagements
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-6 lg:mt-0">
                        {CLIENT_FILTERS.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeFilter === filter.id
                                        ? "bg-primary-container text-white shadow-sm"
                                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Client Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleClients.map((client) => (
                        <div
                            key={client.id}
                            className="bg-surface-container-lowest p-7 rounded-xl border border-outline-variant/80 shadow-sm flex flex-col justify-between"
                        >
                            <div>
                                <div className="-mt-7 -mx-7 mb-5 h-24 sm:h-28 bg-surface-muted border-b border-outline-variant/50 flex items-center justify-center p-4 rounded-t-xl overflow-hidden">
                                    <img
                                        src={client.logo}
                                        alt={client.name}
                                        className="w-full h-full object-contain object-center"
                                    />
                                </div>
                                <div className="flex items-start justify-between mb-4">
                                    <span className="px-2.5 py-1 rounded bg-surface-container font-label-sm text-xs font-bold text-corporate-red uppercase">
                                        {client.categoryLabel}
                                    </span>
                                    <span className="text-xs font-bold text-on-surface-variant tracking-wider">
                                        {client.badge}
                                    </span>
                                </div>
                                <h3 className="font-headline-lg text-xl font-bold text-primary mb-1">
                                    {client.name}
                                </h3>
                                <p className="text-xs text-on-surface-variant mb-4 font-medium">
                                    {client.blurb}
                                </p>
                                <div className="bg-surface-muted p-4 rounded-lg border border-outline-variant/40 mb-5">
                                    <h4 className="font-label-md text-xs font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                        <span className="material-symbols-outlined text-corporate-red text-base">
                                            checklist
                                        </span>
                                        Engaged Scope of Work:
                                    </h4>
                                    <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                                        {client.scope}
                                    </p>
                                </div>
                            </div>
                            <div className="border-t border-outline-variant/50 pt-4 flex items-center justify-between">
                                <span className="text-xs font-semibold text-primary flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                                    {client.statusLabel}
                                </span>
                                <button
                                    onClick={() => setSelectedClientId(client.id)}
                                    className="text-corporate-red hover:text-primary font-label-md text-xs font-bold inline-flex items-center gap-0.5"
                                >
                                    View Dossier
                                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ClientDossierModal
                client={selectedClient}
                onClose={() => setSelectedClientId(null)}
            />
        </section>
    );
}