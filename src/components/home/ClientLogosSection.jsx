import { CLIENT_TAGLINES, filenameToLabel } from "../../data/clientLogos";

// import.meta.glob is a Vite-specific function (not plain JS/React) —
// at build time, Vite scans every file matching this pattern and
// generates one import for each, automatically. { eager: true } means
// "import them all synchronously right now" (as opposed to returning
// lazy import() functions you'd have to await one by one) — for a
// logo grid you want them all available immediately, not loaded
// on demand.
const logoModules = import.meta.glob("../../assets/img/clients/*.{png,jpg,jpeg,svg,webp}", {
    eager: true,
});

// logoModules looks like:
// { "../../assets/img/clients/adani.png": { default: "/assets/adani-a1b2c3.png" }, ... }
// We turn that into a clean array of { key, src, label, tagline }.
const CLIENT_LOGOS = Object.entries(logoModules)
    .map(([path, module]) => {
        const filename = path.split("/").pop().replace(/\.[^/.]+$/, ""); // "adani.png" -> "adani"
        return {
            key: filename,
            src: module.default,
            label: filenameToLabel(filename),
            tagline: CLIENT_TAGLINES[filename] ?? "",
        };
    })
    .sort((a, b) => a.label.localeCompare(b.label));

export default function ClientLogosSection() {
    return (
        <section
            className="py-24 bg-surface-container-lowest overflow-hidden border-t border-outline-variant/30"
            id="clients"
        >
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop text-center mb-16">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold">
                    Trusted by Industry Champions
                </span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-2">
                    Enterprise Client Partnerships
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mt-2">
                    Strategic delivery relationships with global market leaders and high-performing conglomerates.
                </p>
            </div>

            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
                    {CLIENT_LOGOS.map((client) => (
                        <div
                            key={client.key}
                            className="h-24 rounded-xl bg-white p-4 border border-outline-variant/50 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col items-center justify-center group"
                        >
                            <img
                                src={client.src}
                                alt={client.label}
                                className="max-h-10 max-w-[85%] object-contain  transition-all duration-300"
                            />

                            {client.tagline && (
                                <span className="text-[9.5px] uppercase tracking-wider text-outline font-semibold mt-1.5 text-center">
                                    {client.tagline}
                                </span>
                            )}
                        </div>
                    ))}

                    {/* Static closing badge, kept as-is since it isn't a logo */}
                    <div className="h-24 rounded-xl bg-surface-muted p-4 border border-outline-variant/40 flex flex-col items-center justify-center group text-center">
                        <span className="font-label-sm text-[12px] font-bold text-primary">175+ Clients</span>
                        <span className="text-[9px] uppercase tracking-wider text-corporate-red font-semibold mt-0.5">
                            Worldwide Footprint
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}