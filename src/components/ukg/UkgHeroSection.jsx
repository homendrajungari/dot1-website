import { Link } from "react-router-dom";
import ukgLogo from "../../assets/img/ukg-logo.svg";
import { HERO_CAPABILITY_BADGES, HERO_STATS } from "../../data/ukgServicesData";

export default function UkgHeroSection() {
    return (
        <section className="w-full bg-slate-50/70 border-b border-slate-200/80 pt-8 pb-14 md:pt-12 md:pb-20 relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle at 80% 20%, rgba(0, 163, 166, 0.12) 0%, rgba(10, 25, 47, 0) 70%)",
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Hero Copy Left */}
                    <div className="lg:col-span-7 space-y-5">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/70 text-brand-teal text-xs font-bold tracking-wide uppercase">
                            <span className="w-2 h-2 rounded-full bg-brand-bright-teal animate-pulse" />
                            Global Implementation &amp; Managed Services Partner
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[44px] font-extrabold text-brand-navy leading-tight tracking-tight">
                            DOT1 <span className="text-brand-teal">x</span> UKG
                            <span className="block text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 mt-2 font-display">
                                Empowering the Future of Workforce Transformation
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                            At DOT1, we don't just deploy UKG Solutions — we make them work
                            harder, smarter, and longer for your business. As a certified
                            global implementation and managed services partner, we enable
                            enterprise leaders to unlock the full value of UKG's Workforce
                            and Human Capital Management suite, delivering measurable
                            impact across labor efficiency, statutory compliance, and
                            frontline employee experience.
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
                            {HERO_CAPABILITY_BADGES.map((badge) => (
                                <span
                                    key={badge}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 text-slate-700 shadow-sm"
                                >
                                    <i className="fa-solid fa-circle-check text-brand-teal" />{" "}
                                    {badge}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Hero Brand Card Right */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xl shadow-slate-200/40 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-full pointer-events-none z-0" />

                            <div className="relative z-10 flex flex-col items-start gap-4">
                                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl w-32 sm:w-44 flex items-center justify-center">
                                    <img
                                        src={ukgLogo}
                                        alt="UKG Partner Logo"
                                        className="w-full h-auto"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase">
                                        Core Philosophy
                                    </h3>
                                    <p className="text-sm text-slate-600 mt-1">
                                        With a customer-centric philosophy, scalable delivery
                                        model, and deep domain expertise, DOT1 ensures UKG isn't
                                        just a technology you install —{" "}
                                        <strong>it's a transformation you live.</strong>
                                    </p>
                                </div>

                                <div className="w-full pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-center">
                                    {HERO_STATS.map((stat) => (
                                        <div key={stat.label} className="bg-slate-50 p-3 rounded-lg">
                                            <span className="block text-2xl font-extrabold text-brand-teal">
                                                {stat.value}
                                            </span>
                                            <span className="text-xs text-slate-500 font-medium">
                                                {stat.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}