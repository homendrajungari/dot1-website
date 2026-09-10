import { CONKRAFT_CAPABILITIES } from "../../data/productSuiteData";
import conKraftDashboardImg from "../../assets/img/conkraft-dashboard.jpeg";

export default function ConKraftSection() {
    return (
        <section
            id="conkraft"
            className="w-full py-16 md:py-24 max-w-container-max mx-auto px-4 md:px-margin-desktop"
        >
            <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-0.5 bg-deep-navy text-on-primary font-label-sm text-label-sm rounded font-bold tracking-wide">
                    UKG ECOSYSTEM
                </span>
                <span className="font-label-sm text-label-sm text-outline tracking-wider font-semibold">
                    CONKRAFT PLATFORM
                </span>
            </div>

            <h2 className="font-headline-lg md:font-headline-xl text-headline-lg md:text-headline-xl text-primary font-bold mb-4 tracking-tight">
                Contract Workforce Governance &amp; Operational Security
            </h2>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-4xl mb-12">
                Experience the power of intelligent workforce governance with our
                Contract Workforce Management System — a comprehensive platform
                built to streamline, secure, and simplify every stage of your
                extended workforce lifecycle.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                {CONKRAFT_CAPABILITIES.map((cap) => (
                    <div
                        key={cap.title}
                        className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg shadow-sm"
                    >
                        <div className="w-10 h-10 rounded bg-surface-muted flex items-center justify-center text-deep-navy mb-4">
                            <span className="material-symbols-outlined text-[24px]">{cap.icon}</span>
                        </div>
                        <h4 className="font-headline-lg text-[18px] leading-6 text-primary font-bold mb-2">
                            {cap.title}
                        </h4>
                        <p className="font-body-md text-[14px] leading-5 text-on-surface-variant">
                            {cap.description}
                        </p>
                    </div>
                ))}
            </div>

            <div className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
                <div className="bg-surface-muted px-4 sm:px-6 py-4 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="font-label-sm text-label-sm text-on-surface-variant ml-3 font-semibold">
                            ConKraft Enterprise Command Center • Live Telemetry
                        </span>
                    </div>
                    <span className="px-2.5 py-1 bg-surface-container-lowest border border-outline-variant text-deep-navy text-[11px] font-bold uppercase rounded">
                        UKG Validated
                    </span>
                </div>
                <div className="relative w-full aspect-video overflow-hidden bg-deep-navy">
                    <img
                        src={conKraftDashboardImg}
                        alt="Modern contract workforce governance and enterprise management software interface"
                        className="w-full h-full object-cover object-center"
                    />
                </div>
            </div>
        </section>
    );
}