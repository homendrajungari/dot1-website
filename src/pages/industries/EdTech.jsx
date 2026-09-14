import PracticeTopBar from "../../components/edtech/PracticeTopBar";
import HeroSection from "../../components/edtech/HeroSection";
import PracticePillars from "../../components/edtech/PracticePillars";
import ClientEngagements from "../../components/edtech/ClientEngagements";
import ImpactMatrix from "../../components/edtech/ImpactMatrix";
import BrochureBanner from "../../components/edtech/BrochureBanner";
import {
    topBarData,
    heroData,
    pillarsHeading,
    pillarsData,
    clientsHeading,
    clientsData,
    impactMatrixData,
    brochureBannerData,
} from "../../data/edtechData";

export default function EdTech() {
    return (
        <main className="w-full max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 md:space-y-24">
            {/* <PracticeTopBar data={topBarData} /> */}
            <HeroSection data={heroData} />
            <PracticePillars heading={pillarsHeading} pillars={pillarsData} />
            <ClientEngagements heading={clientsHeading} clients={clientsData} />
            <ImpactMatrix data={impactMatrixData} />
            <BrochureBanner data={brochureBannerData} />
        </main>
    );
}