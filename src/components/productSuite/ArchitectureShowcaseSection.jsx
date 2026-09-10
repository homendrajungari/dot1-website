export default function ArchitectureShowcaseSection() {
    return (
        <section className="w-full bg-primary-container text-on-primary py-16 md:py-24">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/10 border border-outline-variant/20 rounded mb-4">
                            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                                verified
                            </span>
                            <span className="font-label-sm text-label-sm text-surface-bright font-semibold uppercase tracking-wider">
                                Certified Integration
                            </span>
                        </div>

                        <h3 className="font-headline-lg md:font-headline-xl text-headline-lg md:text-headline-xl font-bold mb-4 tracking-tight leading-tight">
                            Coherent Landscape, Infinite Potential
                        </h3>

                        <p className="font-body-lg text-body-lg text-primary-fixed-dim mb-6 leading-relaxed">
                            Replaces legacy IS Media and integrates tightly with SAP
                            S/4HANA for a unified coherent landscape.
                        </p>

                        <div className="bg-surface-container-lowest/5 border-l-4 border-corporate-red p-4 mb-8">
                            <p className="font-body-md text-body-md text-surface-container-highest">
                                Modernize legacy SAP IS-Media installations seamlessly.
                                DOT1's architecture eliminates rigid code silos, unlocking
                                agile microservice deployments on modern SAP cloud
                                infrastructure.
                            </p>
                        </div>


                        <a href="https://www.sap.com/products/crm/partners/dot1-solutions-private-limited-integrated-media-solution.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-6 py-3.5 bg-surface-container-lowest text-primary font-label-md text-label-md font-bold rounded hover:bg-surface-muted transition-colors"
                        >
                            <span>View in SAP Partner Directory</span>
                            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                        </a>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="relative w-full rounded-lg overflow-hidden border border-outline-variant/30 shadow-2xl bg-deep-navy aspect-video">
                            <iframe
                                src="https://www.youtube.com/embed/Ox3NrLqZ_aI"
                                title="DOT1 Executive Architecture Briefing"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                loading="lazy"
                                frameBorder="0"
                                className="w-full h-full rounded-xl aspect-video shadow-2xl"
                            />
                        </div>
                        <div className="mt-3 flex flex-col sm:flex-row gap-1 sm:gap-0 sm:items-center sm:justify-between text-xs text-primary-fixed-dim">
                            <span>DOT1 Executive Architecture Briefing</span>
                            <span>Duration: Technical Showcase</span>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}