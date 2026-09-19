import { QUICK_NAV } from "../../data/termsData";

export default function ClauseIndexSidebar() {
    return (
        <aside className="hidden lg:block lg:col-span-4 sticky top-8">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-[0px_4px_20px_rgba(15,31,61,0.05)]">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant">
                    <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">
                        Clause Index
                    </span>
                    <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-muted text-outline">
                        11 Articles
                    </span>
                </div>

                <nav className="space-y-1 font-label-md text-label-md">
                    {QUICK_NAV.map((item) => (

                        <a key={item.id}
                            href={`#${item.id}`}
                            className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-surface-muted text-on-surface-variant hover:text-primary transition-colors"
                        >
                            <span className="truncate">
                                <span className="text-outline mr-2 font-mono text-xs">{item.number}</span>
                                {item.desktopLabel}
                            </span>
                            <span className="material-symbols-outlined text-[16px] opacity-0 group-hover:opacity-100 text-corporate-red transition-opacity">
                                arrow_forward
                            </span>
                        </a>
                    ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-outline-variant bg-surface-muted -mx-6 -mb-6 p-6 rounded-b-xl">
                    <div className="font-label-sm text-label-sm text-outline uppercase tracking-wider mb-2">
                        Legal Secretarial Desk
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3">
                        Direct all official notifications, contractual queries, and notices of assignment to the Secretariat.
                    </p>

                    <a href="mailto:info@dot1.in"
                        className="inline-flex items-center gap-2 font-label-md text-label-md text-corporate-red hover:underline font-semibold"
                    >
                        <span className="material-symbols-outlined text-[18px]">mail</span>
                        info@dot1.in
                    </a>
                </div>
            </div >
        </aside >
    );
}