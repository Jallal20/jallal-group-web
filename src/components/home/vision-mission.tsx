import { Eyebrow } from "@/components/ui/typography";

const items = [
  {
    title: "Technology Adoption",
    description: "Equipping institutions and businesses with dependable digital tools.",
  },
  {
    title: "Digital Skills & Leadership",
    description:
      "Developing technical capacity and entrepreneurial talent from the ground up.",
  },
];

export function VisionMissionSection() {
  return (
    <section className="bg-forest py-16 text-white lg:py-24">
      <div className="page-container">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="light">Our Vision</Eyebrow>
          <h2 className="text-headline-lg font-bold tracking-tight text-white lg:text-display-md">
            Building a Globally Competitive Business Ecosystem Rooted in West
            Africa
          </h2>
          <p className="max-w-2xl text-body-lg leading-relaxed text-on-dark-muted">
            We envision a Sierra Leone and an African continent where local
            enterprises adopt world-class digital systems, young professionals
            build globally relevant technical careers, and entrepreneurship
            drives sustainable economic opportunity.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-8"
            >
              <h3 className="text-title-md font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-body-md leading-relaxed text-on-dark-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
