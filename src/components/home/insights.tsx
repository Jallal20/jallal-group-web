import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/typography";

const insights = [
  {
    label: "Digital Transformation",
    title: "Why Reliable Infrastructure Matters for Growing Businesses",
    description:
      "Examining how structured IT systems and data discipline support long-term enterprise resilience in Sierra Leone.",
  },
  {
    label: "Talent & Education",
    title: "Closing the Digital Skills Gap Through Practical Training",
    description:
      "How industry-aligned curricula prepare emerging professionals for software and technology careers.",
  },
  {
    label: "PropTech & Advisory",
    title: "Modernizing Property Services and SME Operations",
    description:
      "Connecting real estate services and business advisory with practical digital adoption across West Africa.",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="border-b border-line bg-white py-16 lg:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="Insights & Updates"
          title="Perspectives on Technology & Growth"
          actions={
            <Button href="/insights" variant="secondary">
              All Insights
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <article
              key={insight.label}
              className="group hover-lift flex h-full flex-col gap-3 rounded-lg border border-line bg-white p-6 shadow-card transition-colors hover:border-accent/40 hover:shadow-raised"
            >
              <span className="label-caps text-muted">{insight.label}</span>
              <h3 className="text-headline-md font-bold tracking-tight text-ink">
                {insight.title}
              </h3>
              <p className="text-body-md leading-relaxed text-muted">
                {insight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
