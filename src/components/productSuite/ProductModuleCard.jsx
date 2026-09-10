export default function ProductModuleCard({ module, previewImg, onExpand }) {
    const accentText = `text-${module.accent}`;

    return (
        <div className="bg-surface-container-lowest border-2 border-outline-variant p-6 sm:p-8 md:p-10 rounded-lg relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-corporate-red/5 rounded-bl-full pointer-events-none" />

            <div>
                <div className="flex items-center justify-between mb-4">
                    <span className={`font-label-md text-label-md ${accentText} font-bold uppercase tracking-wider`}>
                        {module.moduleLabel}
                    </span>
                    <span className={`material-symbols-outlined ${accentText}`}>{module.icon}</span>
                </div>

                <h4 className="font-headline-lg text-headline-lg text-primary font-bold mb-4">
                    {module.title}
                </h4>

                <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    {module.description}
                </p>

                <ul className="space-y-3 mb-6">
                    {module.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                            <span className={`material-symbols-outlined ${accentText} text-[20px] mt-0.5`}>
                                check_circle
                            </span>
                            <span className="font-body-md text-body-md text-on-surface">{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Live UI Preview */}
                <div className="mb-6 rounded-lg border border-outline-variant overflow-hidden bg-surface-muted">
                    <div className="px-4 py-2.5 bg-surface-container-high border-b border-outline-variant flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                            <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                            <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                            <span className="text-[12px] font-medium text-on-surface-variant ml-2 font-mono">
                                {module.previewLabel}
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="relative bg-surface-container-lowest cursor-pointer group w-full text-left"
                        onClick={() => onExpand(previewImg, module.modalTitle)}
                    >
                        <img
                            src={previewImg}
                            alt={module.modalTitle}
                            className="w-full h-auto object-contain max-h-[260px] group-hover:opacity-95 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-surface-container-lowest/90 border border-outline-variant rounded shadow text-xs font-semibold text-primary">
                                Click to Expand Interface
                            </span>
                        </div>
                    </button>

                    <div className="px-3.5 py-2 bg-surface-container-lowest border-t border-outline-variant/60 text-[11px] text-on-surface-variant flex flex-col sm:flex-row gap-1 sm:gap-0 justify-between sm:items-center">
                        <span>{module.previewCaption}</span>
                        <span className={`${accentText} font-semibold`}>Live System Interface</span>
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-outline-variant flex flex-col sm:flex-row gap-1 sm:gap-0 sm:items-center sm:justify-between">
                <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
                    Target: {module.target}
                </span>
                <span className="font-label-sm text-label-sm text-primary font-bold">
                    Module Verified
                </span>
            </div>
        </div>
    );
}