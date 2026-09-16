import { FILTER_TABS } from "../../data/leadershipData";

export default function FilterTabs({ activeCategory, onSelect }) {
    return (
        <section className="sticky top-0 z-30 bg-surface-bright/95 backdrop-blur border-b border-outline-variant/40 py-4 px-5 md:px-margin-desktop">
            <div className="max-w-container-max mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                    {FILTER_TABS.map((tab) => {
                        const isActive = activeCategory === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => onSelect(tab.id)}
                                className={
                                    isActive
                                        ? "px-4 py-2 rounded-lg font-label-md text-label-md transition-all duration-200 bg-primary text-on-primary font-semibold shadow-sm whitespace-nowrap"
                                        : "px-4 py-2 rounded-lg font-label-md text-label-md transition-all duration-200 text-on-surface hover:text-primary hover:bg-surface-muted whitespace-nowrap"
                                }
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
                <div className="hidden lg:flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[18px] text-corporate-red">sync_saved_locally</span>
                    <span>Advise. Deliver. Optimize.</span>
                </div>
            </div>
        </section>
    );
}