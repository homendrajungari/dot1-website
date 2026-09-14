import { Link } from "react-router-dom";

export default function PracticeTopBar({ data }) {
    return (
        <section className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <div className="flex items-center gap-2">
                <Link
                    to={data.breadcrumb.parentHref}
                    className="hover:text-edtech-navy-850 transition-colors"
                >
                    {data.breadcrumb.parent}
                </Link>
                <span>/</span>
                <span className="text-edtech-navy-850 font-bold">
                    {data.breadcrumb.current}
                </span>
            </div>
            <div className="flex items-center gap-6">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    {data.certBadge}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-600">
                    <span className="material-symbols-outlined text-sm">handshake</span>
                    {data.memberBadge}
                </span>
            </div>
        </section>
    );
}