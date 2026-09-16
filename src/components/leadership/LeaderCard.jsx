import LinkedInIcon from "./LinkedInIcon";

export default function LeaderCard({ leader }) {
    const imageIsRight = leader.imageOrder === "right";

    return (
        <article className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl overflow-hidden custom-shadow-card transition-all duration-300 hover:-translate-y-0.5">
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                    className={
                        imageIsRight
                            ? "lg:col-span-4 lg:order-2 bg-surface-muted relative flex items-center justify-center min-h-[380px] lg:min-h-[440px] border-b lg:border-b-0 lg:border-l border-outline-variant/30"
                            : "lg:col-span-4 bg-surface-muted relative flex items-center justify-center min-h-95 lg:min-h-[440px] border-b lg:border-b-0 lg:border-r border-outline-variant/30"
                    }
                >
                    <img
                        alt={leader.imageAlt}
                        className="w-full h-full object-cover object-center max-h-120"
                        src={leader.imageSrc}
                    />
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-deep-navy/90 text-white backdrop-blur-md p-2 sm:p-2.5 rounded-lg border border-white/10 flex items-center justify-between gap-2 z-10">
                        <div className="min-w-0">
                            <div className="font-label-sm text-[10px] sm:text-label-sm text-primary-fixed uppercase tracking-wider break-words">
                                {leader.badgeEyebrow}
                            </div>
                            <div className="font-label-sm text-label-sm font-bold break-words">{leader.badgeLabel}</div>
                        </div>
                        <span className="material-symbols-outlined text-secondary-fixed text-lg shrink-0">{leader.badgeIcon}</span>
                    </div>
                </div>

                <div
                    className={
                        imageIsRight
                            ? "lg:col-span-8 lg:order-1 p-6 md:p-10 flex flex-col justify-between"
                            : "lg:col-span-8 p-6 md:p-10 flex flex-col justify-between"
                    }
                >
                    <div>
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                            <div>
                                <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                                    {leader.name}
                                </h2>
                                <p className="font-body-md text-body-md font-semibold text-corporate-red mt-1">
                                    {leader.title}
                                </p>
                            </div>

                            <a className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0077B5]/10 text-[#0077B5] hover:bg-[#0077B5] hover:text-white rounded transition-colors duration-200 font-label-md text-label-md font-semibold"
                                href={leader.linkedin}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <LinkedInIcon />
                                <span>Official Profile</span>
                            </a>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {leader.credentials.map((credential) => (
                                <span
                                    key={credential}
                                    className="bg-surface-muted text-primary px-3 py-1 rounded font-label-sm text-label-sm font-semibold border border-outline-variant/40"
                                >
                                    {credential}
                                </span>
                            ))}
                        </div>

                        <blockquote className="bg-surface-muted/50 border-l-4 border-corporate-red p-4 rounded-r-lg mb-6">
                            <p className="font-body-md text-body-md text-primary font-medium italic">
                                &ldquo;{leader.quote}&rdquo;
                            </p>
                        </blockquote>

                        <div className="font-body-md text-body-md text-on-surface-variant space-y-3 leading-relaxed">
                            {leader.bio.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-on-surface-variant font-label-sm text-label-sm">
                        <span>Domain Focus: {leader.domainFocus}</span>
                        <span className="font-semibold text-primary">{leader.committee}</span>
                    </div>
                </div>
            </div>
        </article >
    );
}