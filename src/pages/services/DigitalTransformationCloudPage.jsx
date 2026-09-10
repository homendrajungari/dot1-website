import DigitalTransformationHero from "../../components/digital-transformation/DigitalTransformationHero";
import CloudComputingSection from "../../components/digital-transformation/CloudComputingSection";
import DigitalTransformationSection from "../../components/digital-transformation/DigitalTransformationSection";
import LifecycleSection from "../../components/digital-transformation/LifecycleSection";

export default function DigitalTransformationCloudPage() {
  return (
    <main className="w-full relative overflow-hidden bg-[#fbf8fc]">
      <DigitalTransformationHero />
      <CloudComputingSection />
      <DigitalTransformationSection />
      <LifecycleSection />
    </main>
  );
}