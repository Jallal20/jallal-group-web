import { SectionHeading } from "@/components/ui/typography";
import { VentureCard } from "@/components/venture-card";
import { ventures } from "@/content/ventures";

export function VenturesSection() {
  return (
    <section id="ventures" className="border-b border-line bg-white py-16 lg:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="Digital Ventures"
          title="Digital Ventures and Innovation"
          description="An ecosystem for developing technology-driven products, platforms, and business opportunities across the group. Initiative status reflects verified technical readiness only."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ventures.map((venture) => (
            <VentureCard key={venture.slug} venture={venture} />
          ))}
        </div>
      </div>
    </section>
  );
}
