import OthersHeader from "../../components/others/OthersHeader";
import OthersHero from "../../components/others/OthersHero";
import OthersPillars from "../../components/others/OthersPillars";
import OthersClients from "../../components/others/OthersClients";
import OthersImpactMatrix from "../../components/others/OthersImpactMatrix";

export default function Others() {
    return (
        <main className="w-full max-w-container-max mx-auto px-4 sm:px-8 lg:px-margin-desktop py-10 md:py-14">
            <OthersHeader />
            <OthersHero />
            <OthersPillars />
            <OthersClients />
            <OthersImpactMatrix />
        </main>
    );
}