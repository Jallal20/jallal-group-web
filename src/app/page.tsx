import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about";
import { CompaniesSection } from "@/components/home/companies";
import { VisionMissionSection } from "@/components/home/vision-mission";
import { VenturesSection } from "@/components/home/ventures";
import { PartnershipsSection } from "@/components/home/partnerships";
import { FinalCtaSection } from "@/components/home/final-cta";
import { ProjectsEvents } from "@/components/home/projects-events";
import { listHomepageProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Where Technology Meets Vision",
  description:
    "Jallal Group is a diversified technology-driven business group connecting innovation, digital transformation, entrepreneurship, and opportunities to create meaningful impact across Africa and beyond.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  let items: Awaited<ReturnType<typeof listHomepageProjects>>["items"] = [];
  try {
    ({ items } = await listHomepageProjects(6));
  } catch {
    items = [];
  }

  return (
    <>
      <HeroSection />
      <AboutSection />
      <CompaniesSection />
      <VisionMissionSection />
      <VenturesSection />
      <ProjectsEvents items={items} />
      <PartnershipsSection />
      <FinalCtaSection />
    </>
  );
}
