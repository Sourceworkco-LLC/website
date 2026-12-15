import { Container } from "../Container";
import { caseStudy } from "@/content/site";

/** One case study: our own site work. No client names, no testimonials. */
export function Results() {
  return (
    <section
      id="results"
      className="scroll-mt-6 bg-obsidian py-20 text-bone md:py-28"
      aria-label="Results"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="label text-bone/60">{caseStudy.label}</p>
            <h2 className="display mt-6 text-[clamp(2rem,6vw,4.5rem)]">{caseStudy.title}</h2>
            <p className="measure mt-8 text-lg text-bone/80">{caseStudy.body}</p>
          </div>

          <dl className="grid content-end gap-px border-t rule-on-dark sm:grid-cols-3 lg:col-span-5 lg:col-start-8">
            {caseStudy.facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`border-b rule-on-dark py-6 sm:border-b-0 ${
                  index < caseStudy.facts.length - 1 ? "sm:border-r sm:pr-6" : ""
                } ${index > 0 ? "sm:pl-6" : ""}`}
              >
                <dd className="heading text-2xl xl:text-3xl">{fact.value}</dd>
                <dt className="label mt-3 text-bone/60">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
