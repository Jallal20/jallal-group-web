import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/typography";

export function FinalCtaSection() {
  return (
    <section className="bg-forest py-16 text-white lg:py-24">
      <div className="page-container">
        <div className="flex flex-col items-center rounded-lg border border-white/10 bg-white/[0.04] px-6 py-14 text-center shadow-overlay sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:py-16">
          <div className="flex max-w-2xl flex-col gap-4 items-center sm:items-start">
            <Eyebrow tone="light">Start a Conversation</Eyebrow>
            <h2 className="text-display-md font-bold tracking-tight text-white lg:text-display-lg">
              Your Next Opportunity Starts Here.
            </h2>
            <p className="text-body-lg leading-relaxed text-on-dark-muted">
              Connect with the group to discuss digital solutions,
              training programmes, property services, or strategic
              partnerships.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button
              href="/companies"
              size="lg"
              variant="accent"
              className="btn-press hover:bg-white hover:text-ink"
            >
              Explore Our Companies
            </Button>
            <Button
              href="/partnerships#inquiry"
              size="lg"
              variant="outline"
              className="btn-press border-white/40 text-white hover:border-lime hover:text-lime hover:bg-transparent"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
