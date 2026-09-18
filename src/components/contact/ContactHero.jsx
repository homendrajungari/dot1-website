import contactHero from "../../assets/img/contact-hero.jpeg"

export default function ContactHero() {
    return (
        <section className="w-full min-h-[26rem] sm:min-h-[28rem] md:h-125 relative overflow-hidden bg-deep-navy border-b border-outline-variant/30 py-12 sm:py-14 md:pt-20 md:pb-16">
            <div className="absolute inset-0 z-0">
                <img
                    src={contactHero}
                    alt="DOT1 Global Headquarters Executive Architectural Atrium"
                    className="w-full h-full object-cover object-center absolute inset-0"
                />
                <div className="absolute inset-0 bg-deep-navy/50 " />
                {/* <div className="absolute inset-0 bg-linear-to-t from-deep-navy via-transparent to-deep-navy/20" /> */}
            </div>

            <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="flex items-center gap-2 sm:gap-base mb-4 sm:mb-6 flex-wrap">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-label-sm text-[11px] sm:text-label-sm tracking-wide font-semibold shadow-sm whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-corporate-red shrink-0" />
                        GLOBAL DELIVERY & ENGAGEMENT HUBS
                    </span>
                    <span className="text-white font-label-sm text-label-sm hidden sm:inline-block">
                        Member Firm • Andersen Consulting
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter items-start lg:items-end">
                    <div className="lg:col-span-8">
                        <h1 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-white font-bold tracking-tight break-words">
                            Connect with DOT1 Solutions
                        </h1>
                        <p className="font-body-lg text-sm sm:text-base md:text-body-lg text-white mt-3 sm:mt-4 max-w-3xl leading-relaxed">
                            Global Enterprise Transformation across SAP Cloud, UKG Workforce Management, and
                            Strategic Advisory. Headquartered in Mumbai with delivery centers across India's
                            premier tech corridors.
                        </p>
                    </div>

                    <div className="lg:col-span-4 w-full">
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/20 shadow-lg">
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15 flex-wrap">
                                <span className="flex items-center gap-1.5 font-label-sm text-label-sm font-semibold text-white shrink-0">
                                    <span className="material-symbols-outlined text-corporate-red text-base">
                                        verified_user
                                    </span>
                                    Response SLA
                                </span>
                                <span className="font-label-sm text-[11px] sm:text-label-sm px-2.5 py-0.5 rounded bg-white/15 text-white font-semibold border border-white/20 whitespace-nowrap">
                                    Within 24 Business Hours
                                </span>
                            </div>
                            <div className="pt-3.5 space-y-2 font-label-md text-label-md">

                                <a href="mailto:info@dot1.in"
                                    className="flex items-center gap-2.5 text-white hover:text-secondary-fixed transition-colors group min-w-0"
                                >
                                    <span className="material-symbols-outlined text-primary-fixed-dim group-hover:text-secondary-fixed text-base shrink-0">
                                        mail
                                    </span>
                                    <span className="font-medium truncate">info@dot1.in</span>
                                </a>

                                <a href="tel:+919867756246"
                                    className="flex items-center gap-2.5 text-white hover:text-secondary-fixed transition-colors group min-w-0"
                                >
                                    <span className="material-symbols-outlined text-primary-fixed-dim group-hover:text-secondary-fixed text-base shrink-0">
                                        call
                                    </span>
                                    <span className="font-medium truncate">+91 98677 56246</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </section >
    );
}