import teamImage from "../../assets/img/Our People.jpg";
import { PEOPLE_INFO_CARDS } from "../../data/aboutData";

export default function OurPeople() {
    return (
        <section className="w-full py-20 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto overflow-x-hidden">
            <div className="space-y-12">
                <div className="max-w-3xl min-w-0">
                    <div className="inline-block px-3 py-1 rounded bg-surface-container-high text-corporate-red font-label-md text-label-md tracking-wider mb-3 break-words">
                        CULTURE & HUMAN CAPITAL
                    </div>
                    <h2 className="font-headline-xl text-headline-xl text-deep-navy font-bold leading-tight break-words">OUR PEOPLE</h2>
                    <p className="font-headline-lg text-headline-lg text-corporate-red font-semibold mt-1 break-words">
                        Curious Minds, Passionate Doers
                    </p>
                    <p className="font-body-lg text-body-lg text-on-surface mt-4 leading-relaxed break-words">
                        People are at the heart of DOT1. We're a team of curious minds and passionate doers, bringing
                        energy, empathy, and expertise to everything we do. Together, we combine experience, knowledge, and
                        enthusiasm to turn ideas into outcomes — ensuring every engagement with DOT1 is built on trust,
                        collaboration, and measurable impact.
                    </p>
                </div>

                {/* Team Image with Overlay Stats */}
                <div className="relative rounded-2xl overflow-hidden border border-outline-variant/60 shadow-xl bg-deep-navy group">
                    <div className="relative w-full overflow-hidden">
                        <img
                            src={teamImage}
                            alt="DOT1 Global Delivery and Consulting Team - Curious Minds, Passionate Doers"
                            className="w-full h-[420px] sm:h-96 md:h-[480px] lg:h-[540px] object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-deep-navy via-deep-navy/40 to-transparent pointer-events-none" />

                    {/* Top badges: single flex row so they wrap instead of colliding */}
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-10 flex items-start justify-between gap-2 flex-wrap">
                        <div className="inline-flex items-center gap-2 bg-deep-navy/80 backdrop-blur-sm border border-on-primary/20 rounded-full px-3 sm:px-4 py-1.5 text-on-primary shadow-md max-w-full">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                            <span className="font-label-sm text-label-sm font-semibold tracking-wide uppercase text-secondary-fixed whitespace-nowrap">
                                Global Team In Action
                            </span>
                        </div>

                        <div className="hidden md:inline-flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant/60 rounded-full px-3.5 py-1 text-deep-navy shadow-sm max-w-full">
                            <span className="material-symbols-outlined text-corporate-red text-sm shrink-0">diversity_3</span>
                            <span className="font-label-sm text-label-sm font-semibold whitespace-nowrap">300+ Enterprise Practitioners</span>
                        </div>
                    </div>

                    <div className="max-w-sm min-w-0 bg-deep-navy/75 backdrop-blur-sm p-2.5 sm:p-3 rounded-lg border border-on-primary/15">
                        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                            <span className="material-symbols-outlined text-secondary-fixed text-sm shrink-0">verified</span>
                            <p className="font-label-sm text-label-sm text-secondary-fixed font-bold break-words">
                                The DOT1 Global Delivery & Consulting Team
                            </p>
                        </div>
                        <p className="font-body-md text-body-md text-surface font-bold break-words">
                            Curious Minds, Passionate Doers across Global Centers
                        </p>
                        <p className="font-label-sm text-label-sm text-primary-fixed-dim mt-1 hidden sm:block break-words">
                            Uniting SAP, UKG, cloud architecture, and management consulting talent in seamless cross-border delivery.
                        </p>
                    </div>

                </div>

                {/* Quote Card + Info Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-4 p-6 sm:p-8 rounded-xl border-l-4 border-corporate-red border-y border-r border-outline-variant/60 bg-surface-container-lowest card-shadow flex flex-col justify-between min-w-0">
                        <div className="relative min-w-0">
                            <span className="material-symbols-outlined text-4xl text-outline-variant/40 absolute -top-1 right-0">
                                format_quote
                            </span>
                            <span className="font-label-sm text-label-sm text-corporate-red font-bold uppercase tracking-wider block mb-3 break-words">
                                Cultural Axiom
                            </span>
                            <blockquote className="font-body-lg text-body-lg font-semibold text-deep-navy italic leading-relaxed break-words">
                                "When our people thrive, organizations achieve their fullest potential."
                            </blockquote>
                            <p className="font-body-md text-body-md text-on-surface-variant mt-4 leading-relaxed break-words">
                                This belief shapes our culture, empowering every individual to lead with purpose, deliver with
                                passion, and make a lasting impact for clients worldwide.
                            </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-label-sm text-label-sm text-corporate-red font-semibold break-words">
                                The DOT1 Guiding Principle
                            </span>
                            <span className="material-symbols-outlined text-secondary text-sm shrink-0">award_star</span>
                        </div>
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PEOPLE_INFO_CARDS.map((card) => (
                            <div
                                key={card.title}
                                className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all min-w-0"
                            >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${card.iconBg} ${card.iconColor}`}>
                                    <span className="material-symbols-outlined">{card.icon}</span>
                                </div>
                                <h4 className="font-headline-lg text-headline-lg-mobile text-deep-navy font-bold break-words">{card.title}</h4>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-snug break-words">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}