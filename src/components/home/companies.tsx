import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { companies } from "@/content/companies";
import { SectionHeading } from "@/components/ui/typography";
import type { Company } from "@/lib/types";

function CompanyCard({ company }: { company: Company }) {
  return (
    <article className="group hover-lift flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-colors hover:border-accent/40 hover:shadow-raised">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={company.image}
          alt={company.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="label-caps text-accent">
            {company.index} / {company.category}
          </span>
          <span className="label-caps text-muted">{company.established}</span>
        </div>
        <h3 className="text-headline-md font-bold tracking-tight text-ink lg:text-headline-lg">
          {company.name}
        </h3>
        <p className="text-body-md leading-relaxed text-muted">
          {company.tagline}
        </p>
        <div className="mt-auto border-t border-line pt-5">
          <Link
            href={`/companies/${company.slug}`}
            className="inline-flex items-center gap-2 text-body-sm font-semibold text-ink transition-colors hover:text-accent btn-press"
          >
            Explore {company.name}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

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
          {companies.map((company) => (
            <CompanyCard key={company.slug} company={company} />
          ))}
        </div>
      </div>
    </section>
  );
}
