import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/typography";
import { Icon } from "@/components/icon";
import type { IconName } from "@/lib/types";

const categories: {
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "rocket",
    title: "Investors",
    description:
      "Capital partners evaluating investment in the group's ventures and portfolio companies.",
  },
  {
    icon: "trending-up",
    title: "Businesses",
    description:
      "Enterprises seeking digital transformation, operational scaling and growth advisory.",
  },
  {
    icon: "landmark",
    title: "Institutions",
    description:
      "Government bodies, universities and public institutions shaping capability and digital literacy.",
  },
  {
    icon: "cloud",
    title: "Technology companies",
    description:
      "Technology providers and engineering partners for infrastructure and platform collaboration.",
  },
  {
    icon: "users",
    title: "Entrepreneurs",
    description:
      "Founders and early-stage operators looking for a group structure to build and scale.",
  },
  {
    icon: "handshake",
    title: "Development organizations",
    description:
      "Development agencies and foundations investing in sustainable economic opportunity.",
  },
];

export function PartnershipsSection() {
  return (
    <section
      id="partnerships"
      className="border-b border-line bg-surface py-16 lg:py-24"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Eyebrow>Strategic Partnerships</Eyebrow>
            <h2 className="text-display-md font-bold tracking-tight text-ink lg:text-display-lg">
              Let&apos;s Build Something That Matters.
            </h2>
            <p className="text-body-lg leading-relaxed text-muted">
              Jallal Group welcomes partners from investors, businesses,
              institutions, technology companies, entrepreneurs, and
              development organizations that share our commitment to
              innovation, sustainable growth, and meaningful opportunity
              creation.
            </p>
            <div className="pt-1">
              <Button href="/partnerships" size="lg" className="btn-press">
                Explore Partnership Opportunities
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {categories.map((category) => (
              <article
                key={category.title}
                className="flex flex-col gap-3 rounded-lg border border-line bg-white p-6 hover-lift hover:border-accent/40 transition-all"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-surface text-accent">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-title-md font-semibold text-ink">
                  {category.title}
                </h3>
                <p className="text-body-sm leading-relaxed text-muted">
                  {category.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
