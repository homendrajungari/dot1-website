import ManagementConsultingHero from "../../components/management-consulting/ManagementConsultingHero";
import StrategicAdvisorySection from "../../components/management-consulting/StrategicAdvisorySection";
import OperationAdvisorySection from "../../components/management-consulting/OperationAdvisorySection";
import CioAdvisorySection from "../../components/management-consulting/CioAdvisorySection";
import InnovationGrowthSection from "../../components/management-consulting/InnovationGrowthSection";
import AdvisoryFrameworkSection from "../../components/management-consulting/AdvisoryFrameworkSection";

export default function ManagementConsultingPage() {
    return (
        <main className="w-full overflow-hidden">
            <ManagementConsultingHero />
            <StrategicAdvisorySection />
            <OperationAdvisorySection />
            <CioAdvisorySection />
            <InnovationGrowthSection />
            <AdvisoryFrameworkSection />
        </main>
    );
}