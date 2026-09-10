import { useState } from "react";
import ProductSuiteHeroSection from "../../components/productSuite/ProductSuiteHeroSection";
import MediaVerseSection from "../../components/productSuite/MediaVerseSection";
import ArchitectureShowcaseSection from "../../components/productSuite/ArchitectureShowcaseSection";
import ConKraftSection from "../../components/productSuite/ConKraftSection";
import ComparisonMatrixSection from "../../components/productSuite/ComparisonMatrixSection";
import ImageLightboxModal from "../../components/productSuite/ImageLightboxModal";

export default function ProductSuitePage() {
    const [lightbox, setLightbox] = useState({ isOpen: false, imgSrc: "", title: "" });

    function openLightbox(imgSrc, title) {
        setLightbox({ isOpen: true, imgSrc, title });
    }

    function closeLightbox() {
        setLightbox((prev) => ({ ...prev, isOpen: false }));
    }

    return (
        <main className="w-full bg-background min-h-screen">
            <ProductSuiteHeroSection />
            <MediaVerseSection onExpandImage={openLightbox} />
            <ArchitectureShowcaseSection />
            <ConKraftSection />
            <ComparisonMatrixSection />

            <ImageLightboxModal
                isOpen={lightbox.isOpen}
                imgSrc={lightbox.imgSrc}
                title={lightbox.title}
                onClose={closeLightbox}
            />
        </main>
    );
}