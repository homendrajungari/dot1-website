import { FLAGSHIP_CLIENTS } from "../../data/automobileData";

export default function FlagshipClients() {
    return (
        <section className="space-y-8">
            <div className="space-y-2 border-b border-outline-variant/40 pb-4">
                <span className="font-label-md text-label-md text-corporate-red font-bold tracking-wider">
                    ENTERPRISE CASE STUDIES
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                    Our Flagship Automotive Clients
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                    Scalable enterprise deployments delivering high operational
                    stability and workforce automation across global automotive
                    giants.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {FLAGSHIP_CLIENTS.map((client) => (
                    <div
                        key={client.id}
                        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/80 custom-shadow-ambient overflow-hidden flex flex-col justify-between"
                    >
                        <div>
                            <div className="relative w-full bg-surface-container-lowest border-b border-outline-variant/60 p-4 sm:p-6 flex flex-col items-center justify-center min-h-[160px] sm:min-h-[180px] md:min-h-[200px]">
                                <div className="w-full flex items-center justify-center py-2">
                                    <img
                                        alt={client.logoAlt}
                                        className="w-full max-w-[95%] h-24 sm:h-28 md:h-32 object-contain mx-auto"
                                        src={client.logoUrl}
                                    />
                                </div>
                                <div className="mt-2">
                                    <span className="inline-block px-3 py-1 bg-primary-container text-white font-label-sm text-label-sm font-semibold rounded tracking-wider text-center">
                                        {client.badge}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 sm:p-8 space-y-6">
                                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                                    {client.summary}
                                </p>

                                <div className="bg-surface-container-low rounded-xl p-5 border-l-4 border-corporate-red space-y-2">
                                    <span className="font-label-sm text-label-sm font-bold text-corporate-red tracking-wider uppercase">
                                        {client.scopeTitle}
                                    </span>
                                    <p className="font-body-md text-body-md text-on-surface-variant text-sm sm:text-base leading-relaxed">
                                        {client.scopeDescription}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8 pt-0 flex flex-wrap gap-2">
                            {client.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2.5 py-1 bg-surface-muted text-primary border border-outline-variant/60 rounded text-xs font-label-sm font-semibold"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}