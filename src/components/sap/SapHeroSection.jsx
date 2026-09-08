import { Link } from "react-router-dom";
import { CAPABILITY_BADGES, HERO_METRICS } from "../../data/sapServicesData";

export default function SapHeroSection() {
    return (
        <section className="w-full border-b border-outline-variant/40 bg-surface-container-lowest pt-7 pb-16 md:pb-24">
            <div className="max-w-container-max my-auto mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-8 flex flex-col justify-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-muted border border-outline-variant/60 w-fit mb-6 shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-corporate-red animate-pulse" />
                            <span className="font-label-md text-label-md text-primary-container uppercase tracking-wider">
                                Advise • Deliver • Optimize
                            </span>
                        </div>

                        <h1 className="font-headline-xl text-headline-xl md:text-[54px] md:leading-15.5 text-primary-container tracking-tight mb-6">
                            Architecting Intelligent Enterprises with{" "}
                            <span className="text-corporate-red">SAP S/4HANA</span> &amp; Cloud ERP
                        </h1>

                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-8 leading-relaxed">
                            At DOT1, an <strong className="font-semibold text-primary">Andersen Consulting Member firm</strong>,
                            we empower global enterprises to migrate, modernize, and extract compound value from their SAP
                            ecosystem through architectural certainty and deep domain mastery.
                        </p>

                        <div className="flex flex-wrap gap-2.5 mb-10">
                            {CAPABILITY_BADGES.map((badge) => (
                                <span
                                    key={badge.label}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-surface-muted border border-outline-variant/50 font-label-md text-label-md text-primary font-medium hover:border-corporate-red/50 transition-all"
                                >
                                    <span className="material-symbols-outlined text-[16px] text-corporate-red">{badge.icon}</span>
                                    {badge.label}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 items-center">

                            <a className="px-7 py-3.5 bg-primary-container text-white font-label-md text-label-md rounded font-semibold tracking-wide shadow-sm hover:bg-deep-navy transition-all duration-200 flex items-center gap-2"
                                href="#transformation-roadmap"
                            >
                                Explore Transformation Roadmap
                                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                            </a>

                            <a className="px-7 py-3.5 bg-transparent border-2 border-primary-container text-primary-container font-label-md text-label-md rounded font-semibold tracking-wide hover:bg-surface-muted transition-all duration-200"
                                href="#deployment-models"
                            >
                                View Deployment Editions
                            </a>
                        </div>
                    </div>

                    {/* Right Column: SAP Gold Partner Card */}
                    <div className="lg:col-span-4 w-full">
                        <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-7 shadow-[0px_4px_24px_rgba(15,31,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex items-center justify-between gap-3 pb-6 border-b border-outline-variant/40">
                                <div className="w-40 max-w-full">
                                    <img
                                        alt="SAP Gold Partner Logo"
                                        className="h-auto w-full object-contain"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn76k5QO1bRWUH0bz7bdXUdKhIspGee7E3UCPssKOWr4UtH7fNDF2kRtq8Ndp3DBJhAsj2c68mxrzE98HpZqtyMy9UMLq0N_wy_3BSX_G0CU9dTc4A4jnPl1p79n7z3LFIYDEm0Pb6Usjr_rU-Co19wy26jttGjkmW8BgzXZY0rQlDBxBRQyrNRdU7jU3b6w-DoogJxh-pwRDGbTgrJACqUtITuLc-mVqMkgOj3VHXqVyXuE4_hInhnRYWDvZFTDzJV2s"
                                    />
                                </div>
                                <div className="px-2.5 py-1 bg-secondary-container/30 border border-secondary text-on-secondary-container rounded font-label-sm text-label-sm font-semibold uppercase tracking-wider">
                                    Accredited
                                </div>
                            </div>

                            <div className="mt-6 space-y-5">
                                {HERO_METRICS.map((metric) => (
                                    <div key={metric.title} className="flex items-start gap-3.5">
                                        <div className={`p-2 rounded bg-surface-muted shrink-0 ${metric.iconColor}`}>
                                            <span className="material-symbols-outlined text-[22px]">{metric.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-label-md text-label-md text-primary font-bold">{metric.title}</h4>
                                            <p className="font-label-sm text-label-sm text-on-surface-variant">{metric.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-7 pt-4 border-t border-outline-variant/40 flex items-center justify-between text-outline">
                                <span className="font-label-sm text-label-sm flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[16px] text-corporate-red">verified_user</span>
                                    Enterprise Tier Governance
                                </span>
                                <span className="font-label-sm text-label-sm font-semibold text-primary">DOT1 CoE Certified</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}