import { FILTER_CATEGORIES } from "../../data/careersData";

export default function JobFilterBar({ activeCategory, onChange }) {
    return (
        <div className="mt-8 flex flex-wrap gap-2 pt-2 border-t border-slate-200/60">
            {FILTER_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => onChange(cat.id)}
                        className={
                            isActive
                                ? "px-4 py-2 rounded-xl text-xs font-bold transition-all bg-corporate-navy text-white shadow-sm"
                                : "px-4 py-2 rounded-xl text-xs font-semibold transition-all bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}