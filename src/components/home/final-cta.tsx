import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/typography";

export function FinalCtaSection() {
  return (
    <section className="bg-forest py-16 text-white lg:py-24">
      <div className="page-container">
        <div className="flex max-w-3xl flex-col gap-4">
          <Eyebrow tone="light">Start a Conversation</Eyebrow>
          <h2 className="text-display-md font-bold tracking-tight text-white lg:text-display-lg">
            Ready to Build With Jallal Group?
          </h2>
          <p className="max-w-2xl text-body-lg leading-relaxed text-on-dark-muted">
            Connect with our corporate team or any of our four subsidiaries to
            discuss digital solutions, training programmes, property services,
            or strategic partnerships.
          </p>
        </div>
        <div className="mt-10">
          <Button
            href="/partnerships#inquiry"
            size="lg"
            variant="accent"
            className="btn-press hover:bg-white hover:text-ink"
          >
            Contact Jallal Group
          </Button>
        </div>
      </div>
    </section>
  );
}
