import HeroSection from "../components/home/HeroSection";
import SapPartnerBanner from "../components/home/SapPartnerBanner";
import StatsSection from "../components/home/StatsSection";
import CorePracticesSection from "../components/home/CorePracticesSection";
import PillarsSection from "../components/home/PillarsSection";
import IndustriesSection from "../components/home/IndustriesSection";
import ClientLogosSection from "../components/home/ClientLogosSection";
import GlobalFootprintSection from "../components/home/GlobalFootprintSection";
import MissionVisionSection from "../components/home/MissionVisionSection";

export default function Home() {
    return (
        <main id="home">
            <HeroSection />
            <SapPartnerBanner />
            <StatsSection />
            <CorePracticesSection />
            <PillarsSection />
            <IndustriesSection />
            <ClientLogosSection />
            <GlobalFootprintSection />
            <MissionVisionSection />
        </main>
    );
}