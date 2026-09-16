import networkImage from "../../assets/img/about-network-topology.jpeg";
import { ALIGNMENT_PILLARS } from "../../data/aboutData";

export default function OurPurpose() {
    return (
        <section className="w-full bg-surface-muted py-20 border-y border-outline-variant/50 overflow-x-hidden">
            <div className="max-w-container-max mx-auto px-4 sm:px-8 lg:px-margin-desktop">
                <div className="max-w-3xl mb-12 min-w-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary-fixed/50 text-on-secondary-fixed font-label-md text-label-md mb-3">
                        <span className="material-symbols-outlined text-sm shrink-0">hub</span>
                        <span className="break-words">STRATEGIC ALIGNMENT</span>
                    </div>
                    <h2 className="font-headline-xl text-headline-xl text-deep-navy font-bold break-words">OUR PURPOSE</h2>
                    <p className="font-headline-lg text-headline-lg text-secondary font-semibold mt-1 break-words">
                        Aligning People, Processes, and Technology
                    </p>
                    <p className="font-body-lg text-body-lg text-on-surface mt-4 leading-relaxed break-words">
                        Our mission is to help clients "connect the dots" — aligning people, processes, and technology to
                        drive measurable transformation. Like a "connect the dots" puzzle that reveals a complete picture
                        when all points align, DOT1 enables organizations to gain clarity, cohesion, and sustainable growth
                        through end-to-end transformation.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Visual: Strategic Network */}
                    <div className="lg:col-span-6 rounded-xl overflow-hidden border border-outline-variant/70 institutional-gradient p-2 flex flex-col justify-between shadow-md min-w-0">
                        <div className="p-6 border-b border-on-primary/10 min-w-0">
                            <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider break-words">
                                Transformation Architecture
                            </span>
                            <h3 className="font-headline-lg text-headline-lg text-on-primary font-bold mt-1 break-words">
                                Integrated Node Topology
                            </h3>
                            <p className="font-body-md text-body-md text-on-primary-container mt-1 break-words">
                                Synchronizing enterprise assets for predictable corporate agility.
                            </p>
                        </div>
                        <div className="relative flex-1 flex items-center justify-center p-4">
                            <img
                                src={networkImage}
                                alt="Connecting the Dots Strategic Network of People, Process, Technology, and Data"
                                className="w-full h-auto max-h-80 object-contain rounded-lg"
                            />
                        </div>
                        <div className="p-4 bg-primary-container/80 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-on-primary font-label-sm text-label-sm flex-wrap min-w-0">
                            <span className="flex items-center gap-1.5 break-words">
                                <span className="w-2 h-2 rounded-full bg-secondary-fixed shrink-0" /> Node Synchronicity
                            </span>
                            <span className="flex items-center gap-1.5 break-words">
                                <span className="w-2 h-2 rounded-full bg-corporate-red shrink-0" /> Zero-Loss Cutover
                            </span>
                            <span className="flex items-center gap-1.5 break-words">
                                <span className="w-2 h-2 rounded-full bg-surface-bright shrink-0" /> Scalable Governance
                            </span>
                        </div>
                    </div>

                    {/* Cards: The 3 Alignment Pillars */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-4 min-w-0">
                        {ALIGNMENT_PILLARS.map((pillar) => (
                            <div
                                key={pillar.title}
                                className="p-6 md:p-8 rounded-xl bg-surface-container-lowest border border-outline-variant/60 card-shadow card-shadow-hover transition-all flex items-start gap-4 sm:gap-5 min-w-0"
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${pillar.iconBg}`}>
                                    <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className={`font-label-sm text-label-sm font-bold break-words ${pillar.labelColor}`}>{pillar.label}</span>
                                        <span className="text-outline-variant hidden sm:inline">•</span>
                                        <h4 className="font-headline-lg text-headline-lg text-deep-navy font-bold break-words">{pillar.title}</h4>
                                    </div>
                                    <p className="font-body-md text-body-md text-on-surface mt-2 leading-relaxed break-words">
                                        {pillar.description}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {pillar.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm break-words"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}