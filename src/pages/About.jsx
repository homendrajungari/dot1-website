import AboutHero from "../components/about/AboutHero";
import OurPurpose from "../components/about/OurPurpose";
import OurPeople from "../components/about/OurPeople";
import FoundationalPillars from "../components/about/FoundationalPillars";
import GlobalDeliverySnapshot from "../components/about/GlobalDeliverySnapshot";

export default function About() {
    return (
        <main className="w-full relative overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-surface-container blur-3xl opacity-60 pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-3xl opacity-40 pointer-events-none"
            />

            <AboutHero />
            <OurPurpose />
            <OurPeople />
            <FoundationalPillars />
            <GlobalDeliverySnapshot />
        </main>
    );
}