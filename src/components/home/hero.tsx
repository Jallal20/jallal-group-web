import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/layout/scroll-reveal";

const domains = [
  {
    src: "/images/jallal-tech.jpg",
    alt: "Jallal Tech engineers collaborating at their workstations",
    label: "Technology",
  },
  {
    src: "/images/jallal-properties.jpg",
    alt: "Modern coastal architecture developed by Jallal Properties Group",
    label: "Real Estate",
  },
  {
    src: "/images/jit-campus.jpg",
    alt: "Students learning in the Jallal Institute of Technology computer lab",
    label: "Education",
  },
  {
    src: "/images/ventures-studio.jpg",
    alt: "Team reviewing growth plans during a business strategy workshop",
    label: "Business Development",
  },
];

export function HeroSection() {
  return (
    <section id="home" className="relative flex-1 overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 opacity-[0.1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-white"
      />

      <div className="page-container relative pt-12 pb-20 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-7">
            <ScrollReveal delay={0}>
              <span className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-lime" />
                <span className="label-caps text-lime">
                  Where Technology Meets Vision.
                </span>
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="max-w-3xl text-display-md tracking-tight text-white sm:text-display-lg xl:text-display-xl">
                Building Businesses.
                <br />
                Creating <span className="text-accent">Opportunities.</span>
                <br />
                Shaping the <span className="text-accent">Future.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="max-w-xl text-body-lg leading-relaxed text-on-dark-muted">
                Jallal Group brings together technology, real estate, education,
                and business development to create meaningful opportunities,
                deliver solutions, and drive progress across Africa.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row">
                <Button
                  href="/our-companies/jallal-tech"
                  size="lg"
                  variant="accent"
                  className="btn-press hover:bg-white hover:text-ink"
                >
                  Explore Our Companies
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href="/partnerships#inquiry"
                  size="lg"
                  variant="outline"
                  className="btn-press border-white/40 text-white hover:border-lime hover:text-lime hover:bg-transparent"
                >
                  Partner With Us
                </Button>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal delay={0.15}>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {domains.map((domain, index) => (
                  <figure
                    key={domain.label}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10"
                  >
                    <Image
                      src={domain.src}
                      alt={domain.alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 45vw"
                      priority={index === 0}
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/0 to-transparent"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 bg-lime"
                      />
                      <span className="label-caps text-white/90">
                        {domain.label}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
