import commandCenterImg from "../../assets/img/ukg-pro-wfm.jpeg";
import { INTEGRATION_TAGS } from "../../data/ukgServicesData";

export default function UkgCommandCenterSection() {
    return (
        <section className="py-16 md:py-24 bg-white border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    {/* Image Left */}
                    <div className="lg:col-span-6 flex flex-col">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] group bg-slate-900">
                            <img
                                src={commandCenterImg}
                                alt="UKG Pro WFM Analytics and Command Center"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 block"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/20 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                                        Enterprise Command Center
                                    </span>
                                    <p className="text-xs font-semibold text-slate-800">
                                        Real-Time Global Shift &amp; Attendance Intelligence
                                    </p>
                                </div>
                                <span className="inline-flex items-center px-2.5 py-1 rounded bg-teal-100 text-brand-teal text-[11px] font-bold">
                                    AI Scheduled
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Content Right */}
                    <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                        <div>
                            <span className="text-xs font-bold text-brand-teal uppercase tracking-widest">
                                Enterprise Workforce Management
                            </span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-navy mt-1 tracking-tight">
                                UKG Pro WFM™
                            </h2>
                            <p className="text-sm font-medium text-slate-500 mt-1 italic">
                                Formerly Workforce Dimensions
                            </p>
                        </div>

                        <p className="text-base text-slate-600 leading-relaxed">
                            <strong>UKG Pro WFM™</strong> is where time, talent, and
                            technology converge. Designed for organizations where every
                            shift matters, it serves as a strategic command center for
                            managing global workforce performance. With AI-driven
                            scheduling, real-time visibility, and global scalability, it
                            optimizes labor allocation, controls operational costs, and
                            ensures seamless workforce compliance across complex regional
                            operations.
                        </p>

                        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-5 space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                                <i className="fa-solid fa-network-wired text-brand-teal" />
                                Multi-Platform Integration Powerhouse
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                At DOT1, we combine global rollout expertise with
                                cross-platform integration across{" "}
                                <strong>SAP, Workday, Oracle, and global Payroll engines</strong>{" "}
                                to deliver a flawless deployment experience.
                            </p>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {INTEGRATION_TAGS.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-1 rounded bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="border-l-4 border-brand-teal pl-4 py-1">
                            <h5 className="text-sm font-bold text-slate-800">
                                Our Commitment Beyond Go-Live
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                                Through our UKG Managed Services (AMS), we continuously
                                monitor system health, optimize AI shift models, resolve
                                frontline user queries, and release regular updates — keeping
                                your workforce running smarter every single day.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}