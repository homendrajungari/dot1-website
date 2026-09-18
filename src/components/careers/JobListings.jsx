import { useState } from "react";
import { JOB_LISTINGS } from "../../data/careersData";
import JobFilterBar from "./JobFilterBar";
import JobCard from "./JobCard";

export default function JobListings() {
    const [activeCategory, setActiveCategory] = useState("all");

    const visibleJobs =
        activeCategory === "all"
            ? JOB_LISTINGS
            : JOB_LISTINGS.filter((job) => job.category === activeCategory);

    return (
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
            <div className="border-b border-slate-100 p-6 sm:p-10 bg-linear-to-b from-slate-50/70 to-white">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-700 uppercase">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                            Join Our Global Practice
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Current Open Opportunities
                        </h2>
                        <p className="text-sm text-slate-600 max-w-xl">
                            Select a position to view profile requirements or apply
                            directly via LinkedIn or email.
                        </p>
                    </div>

                    <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                            <i className="fa-solid fa-paper-plane text-sm" />
                        </div>
                        <div className="text-xs text-slate-700">
                            <span className="font-bold text-slate-900 block text-sm">
                                Have a tailored profile?
                            </span>
                            Send your CV directly to{" "}

                            <a href="mailto:info@dot1.in"
                                className="text-blue-700 font-semibold underline hover:text-blue-900"
                            >
                                info@dot1.in
                            </a>{" "}
                            with your domain of expertise.
                        </div>
                    </div>
                </div>

                <JobFilterBar activeCategory={activeCategory} onChange={setActiveCategory} />
            </div>

            <div className="p-6 sm:p-10 space-y-4">
                {visibleJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
        </section >
    );
}