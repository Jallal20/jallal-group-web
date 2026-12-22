import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/typography";

const cards = [
  {
    index: "01",
    category: "Technology & Engineering",
    name: "Jallal Tech",
    description:
      "Software development, digital transformation, data solutions, IT services, and technology infrastructure engineered for modern organizations.",
    href: "/companies/jallal-tech",
  },
  {
    index: "02",
    category: "Education & Talent",
    name: "Jallal Institute of Technology",
    description:
      "Technology education, digital skills development, professional training, and talent development preparing the next generation of African technologists.",
    href: "/companies/jallal-institute-of-technology",
  },
  {
    index: "03",
    category: "Real Estate & PropTech",
    name: "Jallal Properties Group",
    description:
      "Real estate opportunities, trusted property services, and property technology designed to modernize land and building experiences.",
    href: "/companies/jallal-properties-group",
  },
  {
    index: "04",
    category: "Growth & Advisory",
    name: "Elevate 360",
    description:
      "Business growth, digital transformation, practical technology adoption, and structured business development for ambitious organizations.",
    href: "/companies/elevate-360",
  },
];

export function CompaniesSection() {
  return (
    <section id="companies" className="border-b border-line bg-surface py-16 lg:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="Our Companies"
          title="Four Distinct Subsidiaries. One Shared Standard."
          description="Each Jallal Group company operates with its own leadership focus, specialized capabilities, and dedicated service offering."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.name}
              className="group hover-lift flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-colors hover:border-accent/40 hover:shadow-raised"
            >
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="label-caps text-accent">
                    {card.index}
                  </span>
                  <span className="label-caps text-muted">{card.category}</span>
                </div>
                <h3 className="text-headline-md font-bold tracking-tight text-ink lg:text-headline-lg">
                  {card.name}
                </h3>
                <p className="text-body-md leading-relaxed text-muted">
                  {card.description}
                </p>
                <div className="mt-auto border-t border-line pt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-body-sm font-semibold text-ink transition-colors hover:text-accent btn-press"
                  >
                    Explore {card.name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
