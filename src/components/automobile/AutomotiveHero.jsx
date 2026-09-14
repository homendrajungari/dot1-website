import { HERO_IMAGE_URL, HERO_METRICS } from "../../data/automobileData";

export default function AutomotiveHero() {
    return (
        <section className="space-y-6 sm:space-y-8 md:space-y-10">
            <div className="max-w-4xl space-y-3 sm:space-y-4 md:space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/70 text-corporate-red font-label-sm text-label-sm font-semibold tracking-wider uppercase">
                    AUTOMOTIVE VALUE CHAIN & SMART MANUFACTURING
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
                    Optimizing Next-Gen Automotive Manufacturing & Mobility
                </h1>
                <div className="space-y-3 sm:space-y-4 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
                    <p>
                        We help automobile companies optimize their operations with SAP
                        solutions, from production planning and supply chain management
                        to sales and after-sales services. Our expertise ensures
                        manufacturers can improve efficiency, reduce costs, and maintain
                        high-quality standards across the entire value chain.
                    </p>
                    <p>
                        Beyond technology implementation, we provide strategic guidance,
                        process transformation, and ongoing support. By leveraging SAP,
                        automobile companies can enhance operational visibility, respond
                        quickly to market demands, and deliver superior products and
                        experiences to their customers.
                    </p>
                </div>
            </div>

            {/* Hero Visual Container with Live Overlays */}
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden border border-outline-variant/80 custom-shadow-ambient bg-deep-navy">
                <img
                    alt="Automotive Command Center"
                    className="w-full h-auto min-h-[220px] sm:min-h-[320px] md:min-h-95 max-h-[280px] sm:max-h-[420px] md:max-h-160 object-cover object-center brightness-[0.95] contrast-[1.05]"
                    src={HERO_IMAGE_URL}
                />

                {/* Live Telemetry Glass Overlays */}
                <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 md:right-auto md:top-6 md:left-6 flex flex-col gap-2 sm:gap-2.5 pointer-events-none">
                    <div className="backdrop-blur-md bg-primary-container/85 border border-white/20 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-white shadow-lg flex items-center gap-2 sm:gap-2.5 max-w-full">
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
                        <span className="font-label-sm text-[10px] sm:text-label-sm tracking-wider font-semibold truncate">
                            AUTOMOTIVE TELEMETRY | Live Factory Sync
                        </span>
                    </div>
                    <div className="hidden sm:flex backdrop-blur-md bg-primary/80 border border-white/15 px-3 py-1.5 rounded-lg text-surface-variant text-xs font-label-sm font-medium items-center gap-2 max-w-full">
                        <span className="material-symbols-outlined text-xs text-secondary-fixed flex-shrink-0">
                            precision_manufacturing
                        </span>
                        <span className="truncate">SAP S/4HANA Supply Chain: Unified Parts & Assembly</span>
                    </div>
                </div>

                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 pointer-events-none max-w-[calc(100%-1.5rem)] sm:max-w-none">
                    <div className="backdrop-blur-md bg-deep-navy/90 border border-white/20 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-white text-[10px] sm:text-xs font-label-sm font-medium flex items-center gap-1.5 sm:gap-2">
                        <span className="material-symbols-outlined text-xs sm:text-sm text-corporate-red flex-shrink-0">
                            hub
                        </span>
                        <span className="truncate">Assembly Floor Sync: 360° Operations Console</span>
                    </div>
                </div>
            </div>

            {/* Operational Metrics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-xl bg-surface-muted border border-outline-variant/60">
                {HERO_METRICS.map((metric) => (
                    <div key={metric.id} className="space-y-1 min-w-0">
                        <p className={`font-headline-lg text-[1.15rem] sm:text-headline-lg font-bold leading-tight break-words ${metric.valueColor}`}>
                            {metric.value}
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant font-medium break-words">
                            {metric.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}