import { PILLARS } from "../../data/homeData";

export default function PillarsSection() {
    return (
        <section className="py-24 bg-surface-container-lowest" id="pillars">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold">
                        Why Enterprises Partner With Us
                    </span>
                    <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-2">
                        The Five Pillars of Institutional Trust
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                        Balancing deep industry understanding with technical rigour to deliver long-term business
                        continuity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PILLARS.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="p-8 rounded-xl bg-surface-muted border border-outline-variant/40 institutional-shadow-hover transition-all"
                        >
                            <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined">{pillar.icon}</span>
                            </div>
                            <h3 className="font-headline-lg text-[20px] font-bold text-primary mb-3">{pillar.title}</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">{pillar.description}</p>
                        </div>
                    ))}

                    {/* 5th pillar spans 2 columns and has a different layout, so it's written out directly */}
                    <div className="p-8 rounded-xl bg-surface-muted border border-outline-variant/40 institutional-shadow-hover transition-all lg:col-span-2 flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">public</span>
                        </div>
                        <div>
                            <h3 className="font-headline-lg text-[20px] font-bold text-primary mb-2">
                                Global Delivery Footprint
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Supporting global clients across India, Europe, the Middle East, Africa, and the Americas
                                through a hybrid follow-the-sun delivery capability governed by standardized SLA frameworks.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}