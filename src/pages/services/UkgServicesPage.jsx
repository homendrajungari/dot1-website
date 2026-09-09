import UkgHeroSection from "../../components/ukg/UkgHeroSection";
import UkgCommandCenterSection from "../../components/ukg/UkgCommandCenterSection";
import UkgProductsSection from "../../components/ukg/UkgProductsSection";
import UkgQuoteBanner from "../../components/ukg/UkgQuoteBanner";
import UkgPillarsSection from "../../components/ukg/UkgPillarsSection";
import UkgCtaSection from "../../components/ukg/UkgCtaSection";

export default function UkgServicesPage() {
    return (
        <main className="w-full">
            <UkgHeroSection />
            <UkgCommandCenterSection />
            <UkgProductsSection />
            <UkgQuoteBanner />
            <UkgPillarsSection />
            {/* <UkgCtaSection /> */}
        </main>
    );
}