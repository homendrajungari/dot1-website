import SapHeroSection from "../../components/sap/SapHeroSection";
import TransformationRoadmapSection from "../../components/sap/TransformationRoadmapSection";
import IntelligentCoreSection from "../../components/sap/IntelligentCoreSection";
import DeploymentEditionsSection from "../../components/sap/DeploymentEditionsSection";
import AdvantageSection from "../../components/sap/AdvantageSection";

export default function SapServices() {
    return (
        <main className="w-full bg-surface">
            <SapHeroSection />
            <TransformationRoadmapSection />
            <IntelligentCoreSection />
            <DeploymentEditionsSection />
            <AdvantageSection />
        </main>
    );
}