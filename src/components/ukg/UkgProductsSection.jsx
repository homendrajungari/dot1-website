import talkImg from "../../assets/img/ukg-talk.jpeg";
import intouchImg from "../../assets/img/ukg-touch-dx.jpeg";
import { TALK_FEATURES, INTOUCH_HIGHLIGHTS } from "../../data/ukgServicesData";

export default function UkgProductsSection() {
    return (
        <section className="py-16 md:py-24 bg-slate-50/70 border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
                    <span className="text-xs font-bold text-brand-teal uppercase tracking-widest">
                        Flagship Product Solutions
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy mt-1 tracking-tight">
                        Product Services &amp; Digital Workplace Suite
                    </h2>
                    <p className="text-slate-600 mt-3 text-sm sm:text-base">
                        Connecting shift workers, deskless teams, and HR leaders through
                        purposeful mobile communication and touch-free time-tracking
                        hardware.
                    </p>
                </div>

                <div className="space-y-16 lg:space-y-24">
                    {/* UKG Talk — text left, image right on desktop; image first on mobile */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 text-brand-teal font-bold text-xs">
                                <i className="fa-solid fa-comments" /> Mobile Frontline Engagement
                            </div>

                            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                                UKG Talk
                            </h3>

                            <p className="text-base text-slate-600 leading-relaxed">
                                <strong>UKG Talk</strong> transforms workplace communication
                                into genuine connection — because a connected workforce is a
                                committed one. Designed for hybrid, shift-based, and deskless
                                environments, it bridges communication gaps with instant,
                                inclusive messaging, actionable engagement analytics, and
                                community-driven forums that cultivate belonging across
                                distributed enterprise teams.
                            </p>

                            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2 shadow-sm">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                                    The DOT1 Enablement Difference
                                </h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    We go beyond technical deployment to ensure UKG Talk becomes
                                    an everyday organizational habit. Through change enablement
                                    and proactive managed services, we monitor adoption rates,
                                    train managers, craft communication roadmaps, and align
                                    community groups with your evolving corporate culture.
                                </p>
                            </div>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-semibold text-slate-700 pt-2">
                                {TALK_FEATURES.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <i className="fa-solid fa-check text-brand-teal" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-6 order-1 lg:order-2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-900 group">
                                <img
                                    src={talkImg}
                                    alt="UKG Talk App and UKG InTouch DX Terminal"
                                    className="w-full h-64 sm:h-80 md:h-96 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 block"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 backdrop-blur-md rounded-xl border border-white/30 text-xs text-slate-700 font-medium shadow-md">
                                    <span className="font-bold text-brand-navy">
                                        Seamless Frontline Mobile App:
                                    </span>{" "}
                                    Empowering employees to access shift schedules and team
                                    announcements anywhere.
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* UKG InTouch DX — image left, text right */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-6">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-900 group">
                                <img
                                    src={intouchImg}
                                    alt="UKG InTouch DX Biometric Terminal with employee badge access"
                                    className="w-full h-64 sm:h-80 md:h-96 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 block"
                                    style={{ objectPosition: "left center" }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 backdrop-blur-md rounded-xl border border-white/30 text-xs text-slate-700 font-medium shadow-md">
                                    <span className="font-bold text-brand-navy">
                                        UKG InTouch DX Biometric Terminal:
                                    </span>{" "}
                                    High-speed biometric badge verification and time-tracking
                                    telemetry.
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-6 space-y-5">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 text-brand-teal font-bold text-xs">
                                <i className="fa-solid fa-fingerprint" /> Biometric Hardware &amp; IoT Gateway
                            </div>

                            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                                UKG InTouch DX
                            </h3>

                            <p className="text-base text-slate-600 leading-relaxed">
                                The <strong>UKG InTouch DX</strong> is more than just a time
                                clock — it's a digital gateway to workforce productivity,
                                workplace safety, and operational transparency. With features
                                like touch-free biometric recognition, employee self-service
                                access, real-time alerts, and multi-language, multi-site
                                compatibility, it streamlines attendance accountability
                                across distributed manufacturing plants, retail stores, and
                                corporate offices.
                            </p>

                            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2 shadow-sm">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                                    End-to-End Fleet Management by DOT1
                                </h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    DOT1 manages the full device lifecycle — from hardware
                                    procurement and network configuration to biometric
                                    calibration and ongoing firmware updates. Our managed
                                    services guarantee terminal uptime, push statutory
                                    compliance rules, and resolve punch discrepancies in
                                    real-time.
                                </p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                                {INTOUCH_HIGHLIGHTS.map((item) => (
                                    <div
                                        key={item.label}
                                        className="p-3 bg-white border border-slate-200 rounded-lg"
                                    >
                                        <span className="block text-brand-teal font-extrabold text-lg">
                                            <i className={`fa-solid ${item.icon}`} />
                                        </span>
                                        <span className="text-[11px] font-bold text-slate-700">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}