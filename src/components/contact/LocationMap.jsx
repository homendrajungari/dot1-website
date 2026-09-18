import { QUICK_NAV_ITEMS } from "../../data/contactData";

export default function LocationMap({ selectedHub }) {
    return (
        <div className="lg:col-span-6 space-y-6">
            <div className="border-b border-outline-variant/40 pb-4">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-corporate-red rounded-none" />
                    <h2 className="font-label-md text-label-md uppercase font-bold tracking-wider text-primary">
                        WHERE TO FIND US
                    </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                    Select a delivery hub to view it on the map.
                </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-outline-variant/60 bg-surface-container-lowest shadow-sm p-1.5">
                <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
                    <span className="material-symbols-outlined text-corporate-red text-base">
                        location_on
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-primary">
                        Showing: {selectedHub.city}
                    </span>
                </div>
                <iframe
                    key={selectedHub.code}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        selectedHub.mapQuery
                    )}&z=15&output=embed`}
                    width="100%"
                    height="380"
                    style={{ border: 0, borderRadius: "10px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`DOT1 Solutions ${selectedHub.city} Office Map`}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {QUICK_NAV_ITEMS.map((item) => (
                    <div
                        key={item.label}
                        className="bg-surface-container-lowest p-3.5 rounded-lg border border-outline-variant/40 flex items-start gap-2.5"
                    >
                        <span className="material-symbols-outlined text-primary text-xl mt-0.5">
                            {item.icon}
                        </span>
                        <div>
                            <p className="font-label-sm text-label-sm font-bold text-primary">{item.label}</p>
                            <p className="font-label-sm text-label-sm text-on-surface-variant leading-tight">
                                {item.detail}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-primary-container text-white p-6 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <p className="font-label-sm text-label-sm font-semibold tracking-wider text-secondary-fixed">
                        EXECUTIVE DIRECT LINE
                    </p>
                    <p className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-white mt-0.5">
                        +91 98677 56246
                    </p>
                    <p className="font-body-md text-body-md text-primary-fixed-dim">
                        Corporate Advisory: info@dot1.in
                    </p>
                </div>
                <div className="flex items-center gap-2">

                    <a href="mailto:info@dot1.in"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-primary font-label-md text-label-md font-semibold rounded-lg hover:bg-surface-container-low transition-all"
                    >
                        <span className="material-symbols-outlined text-base">outgoing_mail</span>
                        Email Desk
                    </a>
                </div>
            </div>
        </div >
    );
}