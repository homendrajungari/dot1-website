import { RETAIL_TELEMETRY } from "../../data/retailData";
import retailHero from "../../assets/img/retail-hero.jpeg";

export default function RetailHeroSection() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pt-10 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left: Editorial Content */}
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-retail-red text-xs font-bold uppercase tracking-wider mb-4 border border-red-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-retail-red" />
                            Omni-Channel Retail &amp; Consumer Excellence
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-retail-navy leading-[1.08] mb-6 font-display">
                            Intelligent Retail &amp; Enterprise Commerce
                        </h1>

                        <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
                            <p>
                                We help retail businesses leverage{" "}
                                <strong className="text-retail-navy font-semibold">SAP solutions</strong> to
                                streamline their operations, from inventory management and supply chain
                                optimization to sales and customer engagement. Our expertise ensures that
                                retailers can manage their stores efficiently, reduce operational costs, and
                                improve overall productivity.
                            </p>
                            <p>
                                Beyond technology implementation, we partner with our clients to provide
                                strategic guidance, change management, and ongoing support. By aligning SAP
                                capabilities with business goals, we enable retailers to deliver personalized
                                customer experiences, respond faster to market trends, and drive sustainable
                                growth.
                            </p>
                        </div>
                    </div>

                    {/* Quick Telemetry Strip */}
                    <div className="grid grid-cols-3 gap-4 pt-8 mt-6 border-t border-slate-200">
                        {RETAIL_TELEMETRY.map((stat) => (
                            <div key={stat.label}>
                                <div className={`text-2xl sm:text-3xl font-extrabold font-display ${stat.color}`}>
                                    {stat.value}
                                </div>
                                <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Command Center Image & Telemetry Card */}
                <div className="lg:col-span-6 flex flex-col">
                    <div className="relative w-full h-[440px] sm:h-[480px] lg:h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-retail-dark group">
                        <img
                            src={retailHero}
                            alt="Retail Command Center & Omni-channel Operations"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-retail-dark via-retail-dark/30 to-transparent" />

                        {/* Telemetry Overlay Floating Card */}
                        <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-5 rounded-xl bg-white/95 backdrop-blur-md shadow-xl border border-white/60">
                            <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-slate-200 text-[11px] sm:text-xs">
                                <span className="font-bold text-retail-navy flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-retail-red text-sm sm:text-base">
                                        storefront
                                    </span>
                                    Store &amp; POS Telemetry
                                </span>
                                <span className="font-mono text-emerald-600 font-semibold hidden sm:flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live Cloud Sync
                                </span>
                            </div>
                            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-4 pt-2 sm:pt-3 text-[11px] sm:text-xs">
                                <div>
                                    <span className="text-slate-500 block">Inventory Accuracy</span>
                                    <span className="text-retail-navy font-bold text-sm sm:text-base">
                                        99.8% Multi-Ecosystem
                                    </span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block">Receivables Reconciliation</span>
                                    <span className="text-emerald-700 font-bold text-sm sm:text-base">
                                        10% → 0% Unreconciled
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}