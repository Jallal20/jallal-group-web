import { Eyebrow } from "@/components/ui/typography";

const vision =
  "To build an innovative business ecosystem that uses technology, entrepreneurship, and opportunity to contribute to Africa's development.";
const mission =
  "To develop impactful businesses, deliver innovative solutions, empower people, and create sustainable opportunities through technology and strategic partnerships.";

export function VisionMissionSection() {
  return (
    <section className="bg-forest py-16 text-white lg:py-24">
      <div className="page-container">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="light">Our Vision and Mission</Eyebrow>
          <h2 className="text-headline-lg font-bold tracking-tight text-white lg:text-display-md">
            Purpose that guides every initiative.
          </h2>
          <p className="max-w-2xl text-body-lg leading-relaxed text-on-dark-muted">
            The group is built around a clear statement of what it intends
            to achieve and how it intends to get there.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-8">
            <span className="label-caps text-lime">Vision</span>
            <p className="text-body-lg leading-relaxed text-on-dark-muted">
              {vision}
            </p>
          </article>
          <article className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-8">
            <span className="label-caps text-lime">Mission</span>
            <p className="text-body-lg leading-relaxed text-on-dark-muted">
              {mission}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
