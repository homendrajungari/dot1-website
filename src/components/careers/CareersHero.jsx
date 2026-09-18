
import careersHeroImg from "../../assets/img/careers-hero.jpeg";

export default function CareersHero() {
    return (
        <section className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-linear-to-br from-corporate-navy via-slate-900 to-corporate-slate">
            <div className="absolute inset-0 z-0">
                <img
                    src={careersHeroImg}
                    alt="DOT1 Consulting Team at Work"
                    className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000 hover:scale-100"
                />
                <div className="absolute inset-0 bg-linear-to-r from-corporate-navy via-corporate-navy/90 to-transparent" />
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            </div>

            <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-20 lg:py-24 max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wider uppercase">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    DOT1 Solutions • Member Firm of Andersen Consulting
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                    Shape the Future of <br />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-sky-200 to-amber-200">
                        Enterprise Excellence.
                    </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                    Build your career with{" "}
                    <strong className="text-white font-semibold">DOT1 Solutions</strong>.
                    We are enterprise architects, strategic advisors, and passionate
                    technologists driving mission-critical SAP, UKG Workforce
                    Management, and Digital Transformation globally.
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-4">

                    <a href="https://www.linkedin.com/company/dot1-solutions-pvt-ltd-/jobs/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <i className="fab fa-linkedin text-lg" />
                        <span>View All LinkedIn Openings</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-xs opacity-70" />
                    </a>

                    <a href="mailto:info@dot1.in?subject=Application%20for%20Enterprise%20Role%20at%20DOT1"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <i className="fa-regular fa-envelope text-amber-300" />
                        <span>Direct Email: info@dot1.in</span>
                    </a>
                </div>
            </div >
        </section >
    );
}