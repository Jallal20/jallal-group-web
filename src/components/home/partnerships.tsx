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
    icon: "building",
    title: "Enterprise & Corporate",
    description:
      "Digital transformation, software delivery, and operational modernization.",
  },
  {
    icon: "landmark",
    title: "Public Institutions",
    description:
      "Infrastructure, digital literacy, and civic technology initiatives.",
  },
  {
    icon: "users",
    title: "Training Partners",
    description:
      "Workforce readiness and technical curriculum collaboration.",
  },
  {
    icon: "rocket",
    title: "Investors & Ventures",
    description: "Co-building scalable digital ventures in West Africa.",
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
              Collaborate With Jallal Group
            </h2>
            <p className="text-body-lg leading-relaxed text-muted">
              We work alongside corporate organizations, government
              institutions, educational bodies, and international investors to
              deliver high-trust technology and business initiatives across
              Sierra Leone.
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
