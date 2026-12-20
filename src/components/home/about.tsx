import { Eyebrow } from "@/components/ui/typography";

const focusAreas = [
  {
    index: "01",
    title: "Technology & digital transformation",
    description:
      "Software engineering, data solutions and reliable IT infrastructure for public and private institutions.",
  },
  {
    index: "02",
    title: "Education & talent development",
    description:
      "Industry-aligned digital education and practical training for Sierra Leone's next generation of technologists.",
  },
  {
    index: "03",
    title: "Real estate & property opportunities",
    description:
      "Real estate services, property opportunities and property technology across Sierra Leone's high-growth corridors.",
  },
  {
    index: "04",
    title: "Business growth & innovation",
    description:
      "Enterprise growth advisory, digital transformation and structured business development for ambitious organizations.",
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
              A parent business group for four operating companies
            </h2>
            <p className="text-body-lg leading-relaxed text-muted">
              Jallal Group is a diversified business group headquartered in Bo,
              Sierra Leone, uniting technology, real estate, education, and
              business development under one strategic mandate: to solve
              practical business and institutional challenges through
              technology, real estate, education, and entrepreneurship.
            </p>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <p className="text-body-md leading-relaxed text-muted">
              Rather than operating as a single generalist agency, the group
              pairs dedicated domain expertise across software engineering,
              technical education, property technology, and enterprise growth
              advisory, creating a connected ecosystem that strengthens
              businesses and communities.
            </p>
            <ul className="flex flex-col">
              {focusAreas.map((area) => (
                <li
                  key={area.title}
                  className="flex items-start gap-5 border-t border-line py-6 first:border-t-0"
                >
                  <span className="label-caps shrink-0 text-accent">
                    {area.index}
                  </span>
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
