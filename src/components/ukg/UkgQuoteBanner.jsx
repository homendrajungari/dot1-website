export default function UkgQuoteBanner() {
    return (
        <section className="py-16 md:py-20 text-white relative overflow-hidden bg-gradient-to-br from-brand-deep via-brand-navy to-[#003636]">
            <div
                className="absolute inset-0 opacity-15"
                style={{
                    backgroundImage: "radial-gradient(#00A3A6 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="w-12 h-12 mx-auto rounded-full bg-teal-900/60 border border-teal-500/30 flex items-center justify-center text-teal-300 text-xl mb-6">
                    <i className="fa-solid fa-quote-left" />
                </div>

                <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight leading-snug sm:leading-relaxed text-slate-100 max-w-3xl mx-auto italic font-display">
                    "Sustainable success isn't about going live. It's about staying
                    live — efficiently, intelligently, and continuously improving."
                </blockquote>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-teal-300 uppercase tracking-widest">
                    <span>DOT1 Delivery Credo</span>
                    <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-teal-400" />
                    <span>Workforce Center of Excellence</span>
                </div>
            </div>
        </section>
    );
}