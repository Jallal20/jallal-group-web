import { Eyebrow } from "@/components/ui/typography";

const focusAreas = [
  {
    title: "Technology & Systems",
    description: "Software, data, and reliable IT infrastructure.",
  },
  {
    title: "Skills & Talent",
    description: "Industry-aligned digital education and training.",
  },
  {
    title: "Property & Growth",
    description: "Real estate services and business development.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-line bg-white py-16 lg:py-24">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="text-headline-lg font-bold tracking-tight text-ink lg:text-display-md">
              A Diversified Group Built for Long-Term Impact
            </h2>
            <p className="text-body-lg leading-relaxed text-muted">
              Headquartered in Sierra Leone, Jallal Group unites four
              specialized operating companies under one strategic mandate: to
              solve practical business and institutional challenges through
              technology, real estate, education, and entrepreneurship.
            </p>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <p className="text-body-md leading-relaxed text-muted">
              Rather than operating as a single generalist agency, our group
              pairs dedicated domain expertise across technology, real estate,
              property technology, and enterprise growth advisory,
              creating a connected ecosystem that strengthens businesses and
              communities alike.
            </p>
            <ul className="flex flex-col">
              {focusAreas.map((area) => (
                <li
                  key={area.title}
                  className="flex items-start gap-5 border-t border-line py-6 first:border-t-0"
                >
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-title-md font-semibold text-ink">
                      {area.title}
                    </h3>
                    <p className="text-body-sm leading-relaxed text-muted">
                      {area.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
