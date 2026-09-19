export default function PrivacyArticleWrapper({ id, number, sectionLabel, title, children }) {
    return (
        <article
            id={id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5 transition duration-300 hover:shadow-md"
        >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-container text-on-primary font-mono text-xs font-bold">
                        {number}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-primary-container">
                        {title}
                    </h2>
                </div>
                <span className="text-xs font-mono text-slate-400 uppercase hidden sm:inline-block">
                    {sectionLabel}
                </span>
            </div>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4 text-base">
                {children}
            </div>
        </article>
    );
}