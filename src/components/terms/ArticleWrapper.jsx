export default function ArticleWrapper({ id, number, title, children }) {
    return (
        <article
            id={id}
            className="scroll-mt-8 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 sm:p-8 shadow-[0px_4px_20px_rgba(15,31,61,0.05)] transition-all hover:-translate-y-0.5 duration-200"
        >
            <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded bg-primary-container text-on-primary flex items-center justify-center font-mono font-bold text-sm">
                    {number}
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold text-2xl">
                    {title}
                </h2>
            </div>
            <div className="prose max-w-none text-on-surface-variant font-body-md text-body-md space-y-4">
                {children}
            </div>
        </article>
    );
}