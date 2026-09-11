export default function ClientDossierModal({ client, onClose }) {
    if (!client) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-primary/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 sm:top-5 sm:right-5 text-on-surface-variant hover:text-primary transition-colors z-10"
                >
                    <span className="material-symbols-outlined text-2xl">close</span>
                </button>

                <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
                    <span className="px-2.5 py-0.5 rounded bg-surface-container font-label-sm text-xs font-bold text-corporate-red uppercase">
                        {client.categoryLabel}
                    </span>
                    <span className="text-xs font-semibold text-on-surface-variant">
                        {client.dossier.sub}
                    </span>
                </div>

                <h3 className="font-headline-lg text-xl sm:text-2xl font-bold text-primary mb-2 pr-6">
                    {client.name}
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant mb-6 pb-4 border-b border-outline-variant/60">
                    {client.dossier.desc}
                </p>

                <div className="space-y-4">
                    <div>
                        <h4 className="font-label-md text-xs font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-corporate-red text-base">
                                verified
                            </span>
                            Full Deployed Functional Scope
                        </h4>
                        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed bg-surface-muted p-4 rounded-lg border border-outline-variant/40">
                            {client.scope}
                        </p>
                    </div>

                    <div className="pt-2">
                        <h4 className="font-label-md text-xs font-bold text-primary uppercase tracking-wider mb-2">
                            Key Enterprise Metrics
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            {client.dossier.metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="bg-surface-container p-2.5 rounded border border-outline-variant/40"
                                >
                                    <span className="block text-on-surface-variant font-medium text-[11px]">
                                        {metric.label}
                                    </span>
                                    <span className="block font-bold text-primary text-xs mt-0.5">
                                        {metric.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-outline-variant/60 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 bg-primary-container hover:bg-primary text-white text-xs font-bold rounded-lg transition-colors"
                    >
                        Close Inspection
                    </button>
                </div>
            </div>
        </div>
    );
}