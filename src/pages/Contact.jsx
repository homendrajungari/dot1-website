import ContactHero from "../components/contact/ContactHero";
import ContactLocations from "../components/contact/ContactLocations";
import GrievanceSection from "../components/contact/GrievanceSection";
import EngagementLifecycle from "../components/contact/EngagementLifecycle";

export default function Contact() {
    return (
        <main className="w-full bg-surface">
            <ContactHero />
            <ContactLocations />
            <GrievanceSection />
            <EngagementLifecycle />
        </main>
    );
}