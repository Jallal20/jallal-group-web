import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/typography";

const pillars = [
  {
    title: "Enterprise Digital Solutions",
    description:
      "Custom software platforms, data workflows, and cloud-ready infrastructure built through Jallal Tech.",
    ledBy: "Jallal Tech",
  },
  {
    title: "Learning & Talent Ecosystems",
    description:
      "Structured training programmes, digital learning initiatives delivered through Jallal Institute of Technology.",
    ledBy: "Jallal Institute of Technology",
  },
  {
    title: "Property & SME Enablement",
    description:
      "Modern property technology, digital business adoption initiatives across Jallal Properties Group and Elevate 360.",
    ledBy: "Jallal Properties & Elevate 360",
  },
];

export function VenturesSection() {
  return (
    <section id="ventures" className="border-b border-line bg-white py-16 lg:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="Digital Ventures"
          title="Products, Platforms & Emerging Initiatives"
          actions={
            <Button href="/digital-ventures" variant="secondary">
              View Digital Ventures
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group hover-lift flex h-full flex-col gap-3 rounded-lg border border-line bg-white p-6 shadow-card transition-colors hover:border-accent/40 hover:shadow-raised"
            >
              <span className="label-caps text-muted">Venture Pillar</span>
              <h3 className="text-headline-md font-bold tracking-tight text-ink">
                {pillar.title}
              </h3>
              <p className="text-body-md leading-relaxed text-muted">
                {pillar.description}
              </p>
              <p className="text-body-sm font-medium text-accent">
                Led by {pillar.ledBy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
