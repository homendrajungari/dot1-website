import MediaHeroSection from "../../components/media/MediaHeroSection";
import SolutionPillarsSection from "../../components/media/SolutionPillarsSection";
import ClientEngagementsSection from "../../components/media/ClientEngagementsSection";
import BenchmarkMatrixSection from "../../components/media/BenchmarkMatrixSection";
import BrochureSection from "../../components/media/BrochureSection";

export default function MediaEntertainmentPage() {
    return (
        <main className="w-full bg-surface">
            <MediaHeroSection />
            <SolutionPillarsSection />
            <ClientEngagementsSection />
            <BenchmarkMatrixSection />
            <BrochureSection />
        </main>
    );
}