export default function CareersCTA() {
    return (
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Ready to take your next career step?
                </h3>
                <p className="text-sm text-slate-600 max-w-xl">
                    Don't see an exact fit in the list? Send us your credentials and
                    areas of interest. Our practice directors review every profile.
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">

                <a href="mailto:info@dot1.in?subject=General%20Career%20Inquiry%20-%20DOT1"
                    className="px-6 py-3.5 rounded-xl bg-corporate-navy hover:bg-slate-800 text-white text-xs font-bold tracking-wide uppercase transition-all shadow-md"
                >
                    <i className="fa-solid fa-envelope mr-2" />
                    Email Talent Team
                </a>

                <a href="https://www.linkedin.com/company/dot1-solutions-pvt-ltd-/jobs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold tracking-wide uppercase transition-all border border-slate-200"
                >
                    <i className="fab fa-linkedin text-blue-600 mr-2" />
                    LinkedIn Jobs Portal
                </a>
            </div >
        </section >
    );
}