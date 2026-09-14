import IndustryBreadcrumbBar from "../../components/automobile/IndustryBreadcrumbBar";
import AutomotiveHero from "../../components/automobile/AutomotiveHero";
import PracticePillars from "../../components/automobile/PracticePillars";
import FlagshipClients from "../../components/automobile/FlagshipClients";
import ImpactMatrixTable from "../../components/automobile/ImpactMatrixTable";
import BrochureBanner from "../../components/automobile/BrochureBanner";

export default function Automobile() {
    return (
        <main className="w-full max-w-container-max mx-auto px-4 sm:px-6 md:px-12 lg:px-margin-desktop py-8 md:py-12 space-y-16 md:space-y-24">
            {/* <IndustryBreadcrumbBar pageName="AUTOMOBILE & SMART MOBILITY" /> */}
            <AutomotiveHero />
            <PracticePillars />
            <FlagshipClients />
            <ImpactMatrixTable />
            {/* <BrochureBanner /> */}
        </main>
    );
}