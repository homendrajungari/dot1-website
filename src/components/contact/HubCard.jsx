export default function HubCard({ hub, isSelected, onSelect }) {
    const {
        code,
        city,
        tag,
        tagColorClass,
        corridor,
        address,
        isPrimary,
        phone,
        email,
        building,
        buildingIcon,
        mapUrl,
    } = hub;

    return (
        <article
            onClick={() => onSelect(code)}
            className={`bg-surface-container-lowest p-4 sm:p-6 rounded-xl border border-outline-variant/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${isSelected ? "ring-2 ring-corporate-red" : ""
                }`}
        >
            <div className="flex items-start justify-between gap-3 sm:gap-4 flex-wrap">
                <div className="flex items-center gap-3 min-w-0">
                    <div
                        className={
                            isPrimary
                                ? "w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold font-headline-lg-mobile text-lg shrink-0"
                                : "w-10 h-10 rounded-lg bg-surface-muted text-primary border border-outline-variant/50 flex items-center justify-center font-bold font-headline-lg-mobile text-lg shrink-0"
                        }
                    >
                        {code}
                    </div>
                    <div className="min-w-0">
                        <h3 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary truncate">
                            {city}
                        </h3>
                        <p className={`font-label-sm text-label-sm ${tagColorClass} font-semibold tracking-wide truncate`}>
                            {tag}
                        </p>
                    </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-muted text-on-surface-variant text-label-sm font-medium border border-outline-variant/40 whitespace-nowrap shrink-0">
                    {corridor}
                </span>
            </div>

            <div className="mt-4 pt-4 border-t border-outline-variant/30 space-y-2">
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">{address}</p>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 pt-3 border-t border-outline-variant/20">
                {isPrimary ? (
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-label-sm font-medium text-on-surface-variant min-w-0">

                        <a href={`tel:${phone.replace(/\s/g, "")}`}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:text-corporate-red transition-colors flex items-center gap-1 min-w-0"
                        >
                            <span className="material-symbols-outlined text-sm shrink-0">phone_in_talk</span>
                            <span className="truncate">{phone}</span>
                        </a>
                        <span className="text-outline-variant hidden sm:inline">•</span>

                        <a href={`mailto:${email}`}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:text-corporate-red transition-colors flex items-center gap-1 min-w-0"
                        >
                            <span className="material-symbols-outlined text-sm shrink-0">alternate_email</span>
                            <span className="truncate">{email}</span>
                        </a>
                    </div>
                ) : (
                    <div className="flex items-center gap-4 text-label-sm font-medium text-on-surface-variant min-w-0">
                        <span className="flex items-center gap-1 min-w-0">
                            <span className="material-symbols-outlined text-sm shrink-0">{buildingIcon}</span>
                            <span className="truncate">{building}</span>
                        </span>
                    </div>
                )
                }

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelect(code);
                        }}
                        aria-pressed={isSelected}
                        className={
                            isSelected
                                ? "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-corporate-red text-white font-label-md text-label-md font-semibold"
                                : "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:border-corporate-red hover:text-corporate-red font-label-md text-label-md font-semibold transition-colors"
                        }
                    >
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {isSelected ? "Shown on Map" : "View on Map"}
                    </button>

                    <a href={mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white font-label-md text-label-md font-semibold transition-all"
                    >
                        <span>Open in Google Maps</span>
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                </div >
            </div >
        </article >
    );
}