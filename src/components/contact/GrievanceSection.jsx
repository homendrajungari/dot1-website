export default function GrievanceSection() {
    return (
        <section className="w-full pb-16 md:pb-20">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="bg-surface-muted border border-outline-variant/60 rounded-xl p-8 lg:p-10 shadow-sm relative overflow-hidden">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-outline-variant/40">
                        <div>
                            <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-corporate-red">
                                STATUTORY GOVERNANCE & COMPLIANCE
                            </span>
                            <h3 className="font-headline-lg text-headline-lg font-bold text-primary mt-1">
                                Grievance Redressal Mechanism
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-2xl">
                                Under statutory regulatory mandates, enterprise stakeholders and clients may
                                escalate governance, contract compliance, or operational concerns directly to
                                executive oversight.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-primary">policy</span>
                            <div className="text-right hidden sm:block">
                                <p className="font-label-sm text-label-sm font-bold text-primary">
                                    Governance Framework
                                </p>
                                <p className="font-label-sm text-label-sm text-outline">
                                    Andersen Consulting Protocol
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
                        <div>
                            <p className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">
                                Grievance Redressal Officer
                            </p>
                            <p className="font-body-lg text-body-lg font-bold text-primary mt-1">
                                Sujeet Kulkarni
                            </p>
                            <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Chief Executive Officer
                            </p>
                        </div>
                        <div>
                            <p className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">
                                Direct Redressal Email
                            </p>

                            <a href="mailto:sujeet.kulkarni@dot1.in"
                                className="font-body-md text-body-md font-semibold text-primary hover:text-corporate-red transition-colors block mt-1"
                            >
                                sujeet.kulkarni@dot1.in
                            </a>
                            <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Official Governance Channel
                            </p>
                        </div>
                        <div>
                            <p className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">
                                Direct Operational Line
                            </p>

                            <a href="tel:+919867756246"
                                className="font-body-md text-body-md font-semibold text-primary hover:text-corporate-red transition-colors block mt-1"
                            >
                                +91 98677 56246
                            </a>
                            <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Mon–Fri, 9:00 AM – 6:00 PM IST
                            </p>
                        </div>
                        <div>
                            <p className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">
                                Statutory Seat
                            </p>
                            <p className="font-body-md text-body-md font-semibold text-primary mt-1">
                                Accord Classic, Goregaon (East)
                            </p>
                            <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Mumbai 400063, Maharashtra
                            </p>
                        </div>
                    </div>
                </div>
            </div >
        </section >
    );
}