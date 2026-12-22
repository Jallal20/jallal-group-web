import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about";
import { CompaniesSection } from "@/components/home/companies";
import { VisionMissionSection } from "@/components/home/vision-mission";
import { VenturesSection } from "@/components/home/ventures";
import { PartnershipsSection } from "@/components/home/partnerships";
import { InsightsSection } from "@/components/home/insights";
import { FinalCtaSection } from "@/components/home/final-cta";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Where Technology Meets Vision",
  description:
    "Jallal Group is a diversified technology-driven business group connecting innovation, digital transformation, entrepreneurship, and opportunities to create meaningful impact across Africa and beyond.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CompaniesSection />
      <VisionMissionSection />
      <VenturesSection />
      <PartnershipsSection />
      <InsightsSection />
      <FinalCtaSection />
    </>
  );
}
