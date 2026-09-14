export default function ClientCard({ client }) {
    const { logo, logoAlt, logoTreatment, tag, description, scope, tags } =
        client;

    return (
        <article className="bg-surface-container-lowest rounded border border-outline-variant overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
                {/* Logo / photo header */}
                {logoTreatment === "photo" ? (
                    <div className="w-full bg-surface-muted border-b border-outline-variant overflow-hidden min-h-[160px] h-44 flex items-center justify-center">
                        <img src={logo} alt={logoAlt} className="w-full h-full object-cover" />
                    </div>
                ) : (
                    <div className="w-full bg-white border-b border-outline-variant py-6 px-8 flex items-center justify-center min-h-[160px]">
                        <img src={logo} alt={logoAlt} className="max-h-24 w-auto object-contain" />
                    </div>
                )}

                <div className="p-6 md:p-8">
                    <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-surface-muted text-primary font-label-sm text-label-sm font-semibold tracking-wider rounded border border-outline-variant">
                            {tag}
                        </span>
                    </div>

                    <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                        {description}
                    </p>

                    <div className="bg-surface-muted p-5 rounded border border-outline-variant mb-6">
                        <p className="font-label-md text-label-md font-bold text-primary uppercase tracking-wide mb-2 flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-corporate-red text-base">
                                task_alt
                            </span>
                            Scope of Engagement
                        </p>
                        <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                            {scope}
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0">
                <div className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant">
                    {tags.map((t) => (
                        <span
                            key={t}
                            className="px-2.5 py-1 bg-surface-container text-on-surface font-label-sm text-label-sm rounded font-medium"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}