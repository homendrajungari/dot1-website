export default function JobCard({ job }) {
    return (
        <div className="job-item p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-lg transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 group">
            <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                    <span className={job.badgeClass}>{job.badgeLabel}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">
                        {job.tagLabel}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {job.title}
                </h3>
                <p className="text-xs text-slate-500 max-w-2xl">{job.description}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0">

                <a href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800 text-xs font-bold transition-all duration-200 flex items-center gap-2"
                >
                    <span>Apply on LinkedIn</span>
                    <i className="fa-solid fa-arrow-right text-[10px]" />
                </a>
            </div>
        </div >
    );
}