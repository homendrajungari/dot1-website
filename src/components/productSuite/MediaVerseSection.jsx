import { MEDIA_PILLARS, PRODUCT_MODULES } from "../../data/productSuiteData";
import ProductModuleCard from "./ProductModuleCard";
import mediaVerseDashboardImg from "../../assets/img/media-verse-dashboard.jpeg";
import adCraftPreviewImg from "../../assets/img/ad-craft.jpg";
import sdCraftPreviewImg from "../../assets/img/sd-craft.jpg";

const MODULE_IMAGES = {
    "ad-craft": adCraftPreviewImg,
    "sd-craft": sdCraftPreviewImg,
};

export default function MediaVerseSection({ onExpandImage }) {
    return (
        <section
            id="media-verse"
            className="w-full py-16 md:py-24 max-w-container-max mx-auto px-4 md:px-margin-desktop"
        >
            <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-0.5 bg-corporate-red text-on-primary font-label-sm text-label-sm rounded font-bold tracking-wide">
                    MEDIA VERSE SUITE
                </span>
                <span className="font-label-sm text-label-sm text-outline tracking-wider font-semibold">
                    FLAGSHIP PLATFORM
                </span>
            </div>

            <h2 className="font-headline-lg md:font-headline-xl text-headline-lg md:text-headline-xl text-primary font-bold mb-4 tracking-tight">
                Next-Generation Media Architecture &amp; Monetization
            </h2>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-4xl mb-12">
                Our Media Verse suite—including Ad Craft, SD Craft, Layout-X, and
                more—empowers media organizations across print, digital, and
                broadcast to manage end-to-end digital transformation.
            </p>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                {MEDIA_PILLARS.map((pillar) => (
                    <div
                        key={pillar.title}
                        className="bg-surface-container-lowest border border-outline-variant p-8 rounded-lg shadow-sm hover:border-corporate-red transition-colors"
                    >
                        <div className="w-12 h-12 rounded bg-surface-muted flex items-center justify-center text-corporate-red mb-5">
                            <span className="material-symbols-outlined text-[28px]">{pillar.icon}</span>
                        </div>
                        <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-2">
                            {pillar.title}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                            {pillar.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Dashboard Showcase */}
            <div className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm mb-16">
                <div className="bg-surface-muted px-4 sm:px-6 py-4 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="w-3 h-3 rounded-full bg-outline-variant" />
                        <span className="font-label-sm text-label-sm text-on-surface-variant ml-3 font-semibold">
                            Media Verse Console • Cross-Channel Management
                        </span>
                    </div>
                    <span className="px-2.5 py-1 bg-surface-container-lowest border border-outline-variant text-corporate-red text-[11px] font-bold uppercase rounded">
                        S/4HANA Ready
                    </span>
                </div>
                <div className="relative w-full aspect-video overflow-hidden bg-primary">
                    <img
                        src={mediaVerseDashboardImg}
                        alt="Modern enterprise media cloud technology platform dashboard"
                        className="w-full h-full object-cover object-center"
                    />
                </div>
            </div>

            {/* Ad Craft & SD Craft */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {PRODUCT_MODULES.map((module) => (
                    <ProductModuleCard
                        key={module.id}
                        module={module}
                        previewImg={MODULE_IMAGES[module.id]}
                        onExpand={onExpandImage}
                    />
                ))}
            </div>
        </section>
    );
}