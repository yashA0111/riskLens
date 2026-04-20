import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { ArchitectureSection } from "@/components/landing/ArchitectureSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DemoPreviewSection } from "@/components/landing/DemoPreviewSection";
import { FutureScopeSection } from "@/components/landing/FutureScopeSection";
import { CTASection } from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ArchitectureSection />
      <FeaturesSection />
      <DemoPreviewSection />
      <FutureScopeSection />
      <CTASection />
    </>
  );
}
