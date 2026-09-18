import CareersHero from "../components/careers/CareersHero";
import CareersStats from "../components/careers/CareersStats";
import JobListings from "../components/careers/JobListings";
import CareersCulture from "../components/careers/CareersCulture";
import CareersCTA from "../components/careers/CareersCTA";

export default function Careers() {
    return (
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 md:space-y-16">
            <CareersHero />
            <CareersStats />
            <JobListings />
            <CareersCulture />
            <CareersCTA />
        </main>
    );
}