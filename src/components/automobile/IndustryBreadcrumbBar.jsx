export default function IndustryBreadcrumbBar({
    category = "INDUSTRIES",
    pageName,
    certBadgeText = "CERTIFIED SAP GOLD PARTNER",
    partnerBadgeText = "ANDERSEN CONSULTING MEMBER FIRM",
}) {
    return (
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/40 pb-5">
            <div className="flex items-center gap-2">
                <span className="font-label-md text-label-md tracking-wider text-corporate-red font-bold">
                    {category}
                </span>
                <span className="text-outline-variant font-body-md text-body-md">/</span>
                <span className="font-label-md text-label-md tracking-wider text-primary-container font-semibold">
                    {pageName}
                </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-surface-muted border border-outline-variant/60 font-label-sm text-label-sm text-primary-container font-semibold">
                    <span className="w-2 h-2 rounded-full bg-corporate-red"></span>
                    {certBadgeText}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary-container text-white font-label-sm text-label-sm font-medium tracking-wide">
                    {partnerBadgeText}
                </span>
            </div>
        </section>
    );
}