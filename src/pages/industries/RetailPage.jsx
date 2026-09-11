import RetailHeroSection from "../../components/retail/RetailHeroSection";
import RetailPillarsSection from "../../components/retail/RetailPillarsSection";
import RetailClientsSection from "../../components/retail/RetailClientsSection";
import RetailImpactMatrixSection from "../../components/retail/RetailImpactMatrixSection";
import RetailBrochureSection from "../../components/retail/RetailBrochureSection";

export default function RetailPage() {
    return (
        <main className="w-full relative pb-20">
            <RetailHeroSection />
            <RetailPillarsSection />
            <RetailClientsSection />
            <RetailImpactMatrixSection />
            <RetailBrochureSection />
        </main>
    );
}