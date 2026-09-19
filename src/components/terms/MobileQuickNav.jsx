import { QUICK_NAV } from "../../data/termsData";

export default function MobileQuickNav() {
    return (
        <div className="lg:hidden mb-8 sticky top-4 z-40 bg-surface/95 backdrop-blur-md py-2.5 -mx-4 px-4 border-y border-outline-variant/60 shadow-sm">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <span className="font-label-sm text-label-sm text-outline shrink-0 uppercase tracking-wider">
                    Quick Nav:
                </span>
                {QUICK_NAV.map((item) => (

                    <a key={item.id}
                        href={`#${item.id}`}
                        className="shrink-0 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors"
                    >
                        {item.mobileLabel}
                    </a>
                ))}
            </div>
        </div >
    );
}