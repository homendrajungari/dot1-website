import teamImage from "../../assets/img/Our People.jpg";
import { PEOPLE_INFO_CARDS } from "../../data/aboutData";

export default function OurPeople() {
    return (
        <section className="w-full py-20 px-4 sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto">
            <div className="space-y-12">
                <div className="max-w-3xl">
                    <div className="inline-block px-3 py-1 rounded bg-surface-container-high text-corporate-red font-label-md text-label-md tracking-wider mb-3">
                        CULTURE & HUMAN CAPITAL
                    </div>
                    <h2 className="font-headline-xl text-headline-xl text-deep-navy font-bold leading-tight">OUR PEOPLE</h2>
                    <p className="font-headline-lg text-headline-lg text-corporate-red font-semibold mt-1">
                        Curious Minds, Passionate Doers
                    </p>
                    <p className="font-body-lg text-body-lg text-on-surface mt-4 leading-relaxed">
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
                            className="w-full h-80 sm:h-96 md:h-[480px] lg:h-[540px] object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-deep-navy via-deep-navy/30 to-transparent pointer-events-none" />

                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-deep-navy/80 backdrop-blur-sm border border-on-primary/20 rounded-full px-4 py-1.5 text-on-primary shadow-md">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-label-sm text-label-sm font-semibold tracking-wide uppercase text-secondary-fixed">
                            Global Team In Action
                        </span>
                    </div>

                    <div className="absolute top-4 right-4 hidden sm:inline-flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant/60 rounded-full px-3.5 py-1 text-deep-navy shadow-sm">
                        <span className="material-symbols-outlined text-corporate-red text-sm">diversity_3</span>
                        <span className="font-label-sm text-label-sm font-semibold">300+ Enterprise Practitioners</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 text-on-primary">
                        <div className="max-w-2xl bg-deep-navy/75 backdrop-blur-sm p-4 sm:p-5 rounded-xl border border-on-primary/15">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="material-symbols-outlined text-secondary-fixed text-lg">verified</span>
                                <p className="font-label-md text-label-md text-secondary-fixed font-bold">
                                    The DOT1 Global Delivery & Consulting Team
                                </p>
                            </div>
                            <p className="font-headline-lg-mobile sm:font-headline-lg text-surface font-bold">
                                Curious Minds, Passionate Doers across Global Centers
                            </p>
                            <p className="font-body-md text-body-md text-primary-fixed-dim mt-1 hidden sm:block">
                                Uniting SAP, UKG, cloud architecture, and management consulting talent in seamless cross-border delivery.
                            </p>
                        </div>
                        <div className="hidden lg:flex items-center gap-3 bg-surface-container-lowest/95 text-deep-navy px-5 py-3 rounded-xl border border-outline-variant/60 shadow-lg flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-corporate-red/10 flex items-center justify-center text-corporate-red">
                                <span className="material-symbols-outlined">groups</span>
                            </div>
                            <div>
                                <span className="block font-label-sm text-label-sm text-on-surface-variant font-medium">One Firm Spirit</span>
                                <span className="block font-label-md text-label-md font-bold text-deep-navy">High-Performance Ethos</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quote Card + Info Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-4 p-6 sm:p-8 rounded-xl border-l-4 border-corporate-red border-y border-r border-outline-variant/60 bg-surface-container-lowest card-shadow flex flex-col justify-between">
                        <div className="relative">
                            <span className="material-symbols-outlined text-4xl text-outline-variant/40 absolute -top-1 right-0">
                                format_quote
                            </span>
                            <span className="font-label-sm text-label-sm text-corporate-red font-bold uppercase tracking-wider block mb-3">
                                Cultural Axiom
                            </span>
                            <blockquote className="font-body-lg text-body-lg font-semibold text-deep-navy italic leading-relaxed">
                                "When our people thrive, organizations achieve their fullest potential."
                            </blockquote>
                            <p className="font-body-md text-body-md text-on-surface-variant mt-4 leading-relaxed">
                                This belief shapes our culture, empowering every individual to lead with purpose, deliver with
                                passion, and make a lasting impact for clients worldwide.
                            </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                            <span className="font-label-sm text-label-sm text-corporate-red font-semibold">
                                The DOT1 Guiding Principle
                            </span>
                            <span className="material-symbols-outlined text-secondary text-sm">award_star</span>
                        </div>
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PEOPLE_INFO_CARDS.map((card) => (
                            <div
                                key={card.title}
                                className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all"
                            >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${card.iconBg} ${card.iconColor}`}>
                                    <span className="material-symbols-outlined">{card.icon}</span>
                                </div>
                                <h4 className="font-headline-lg text-headline-lg-mobile text-deep-navy font-bold">{card.title}</h4>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-snug">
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