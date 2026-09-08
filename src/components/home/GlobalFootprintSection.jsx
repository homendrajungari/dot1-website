import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DELIVERY_LOCATIONS, CONTINENT_FILTERS } from "../../data/homeData";

export default function GlobalFootprintSection() {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markerGroupRef = useRef(null);
    const allMarkersRef = useRef([]);
    const [activeFilter, setActiveFilter] = useState("all");

    useEffect(() => {
        const map = L.map(mapContainerRef.current, {
            center: [20, 15],
            zoom: 2,
            minZoom: 2,
            maxZoom: 10,
            zoomControl: false,
            scrollWheelZoom: false,
        });
        mapInstanceRef.current = map;

        L.control.zoom({ position: "topright" }).addTo(map);

        // Free, keyless OpenStreetMap tiles — no account, no watermark,
        // no rate-limit surprises. Darkened via the .dark-tile-map CSS
        // filter on the container instead of relying on a paid dark tile set.
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            subdomains: "abc",
            maxZoom: 19,
        }).addTo(map);

        const glowingIcon = L.divIcon({
            className: "custom-pulse-marker",
            html: '<div class="pulse-marker-pin"></div>',
            iconSize: [12, 12],
            iconAnchor: [6, 6],
            popupAnchor: [0, -10],
        });

        const markerGroup = L.featureGroup().addTo(map);
        markerGroupRef.current = markerGroup;

        allMarkersRef.current = DELIVERY_LOCATIONS.map((loc) => {
            const popupContent = `
        <div style="font-family:'Inter',sans-serif;">
          <div style="font-size:11px; text-transform:uppercase; font-weight:700; color:#fdda5a; margin-bottom:2px;">Project Delivered</div>
          <div style="font-size:14px; font-weight:700; color:#ffffff; margin-bottom:4px;">${loc.name}</div>
          <div style="font-size:12px; color:#c5c6ce;">${loc.type}</div>
          <div style="margin-top:6px; padding-top:6px; border-top:1px solid rgba(255,255,255,0.1); font-size:11px; color:#93c5fd; display:flex; align-items:center; gap:4px;">
            <span>●</span> SLA Governed Global Node
          </div>
        </div>
      `;

            const marker = L.marker([loc.lat, loc.lng], { icon: glowingIcon }).bindPopup(popupContent, {
                className: "dark-popup",
            });
            marker.region = loc.region;
            markerGroup.addLayer(marker);
            return marker;
        });

        map.on("click", () => map.scrollWheelZoom.enable());

        return () => {
            map.remove();
        };
    }, []);

    useEffect(() => {
        const map = mapInstanceRef.current;
        const markerGroup = markerGroupRef.current;
        if (!map || !markerGroup) return;

        markerGroup.clearLayers();
        allMarkersRef.current.forEach((marker) => {
            if (activeFilter === "all" || marker.region === activeFilter) {
                markerGroup.addLayer(marker);
            }
        });

        const filterConfig = CONTINENT_FILTERS.find((f) => f.key === activeFilter);
        if (filterConfig) {
            map.flyTo(filterConfig.flyTo, filterConfig.zoom, { duration: 1.2 });
        }
    }, [activeFilter]);

    return (
        <section className="py-20 bg-deep-navy text-white relative overflow-hidden" id="footprint">
            <div className="absolute inset-0 hero-glow-grid opacity-15 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/60 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-7xl mx-auto px-4 md:px-margin-desktop relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-corporate-red/20 border border-corporate-red/30 mb-2">
                            <span className="inline-block w-2 h-2 rounded-full bg-corporate-red" />
                            <span className="text-[11px] uppercase tracking-widest font-bold text-corporate-red">
                                Global Delivery Operations
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            Our Global Clients &amp; Footprint
                        </h2>
                        <p className="text-sm text-surface-container-high/80 mt-1.5">
                            Mission-critical project deliveries across 27 interconnected enterprise nodes.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {CONTINENT_FILTERS.map((filter) => (
                            <button
                                key={filter.key}
                                onClick={() => setActiveFilter(filter.key)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${activeFilter === filter.key
                                    ? "bg-white text-deep-navy shadow"
                                    : "bg-white/10 hover:bg-white/20 text-surface-container-high"
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-slate-900/80 backdrop-blur-md p-2 shadow-2xl relative overflow-hidden">
                    <div
                        ref={mapContainerRef}
                        className="dark-tile-map w-full h-[540px] rounded-xl overflow-hidden relative z-0"
                        tabIndex={0}
                    />

                    <div className="absolute bottom-6 left-6 z-[400] hidden sm:flex items-center gap-6 px-4 py-2.5 rounded-lg bg-deep-navy/90 backdrop-blur-md border border-white/15 text-xs text-surface-container-high shadow-lg pointer-events-none">
                        {/* <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed shadow-[0_0_8px_#ffe178]" />
                            <span>Active Delivery Node</span>
                        </div> */}
                        <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                            <span className="material-symbols-outlined text-[16px] text-primary-fixed">public</span>
                            <span>5 Continents Covered</span>
                        </div>
                        <div className="flex items-center gap-2 border-l border-white/20 pl-4 text-white/60">
                            <span className="material-symbols-outlined text-[16px]">touch_app</span>
                            <span>Click node for details</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}