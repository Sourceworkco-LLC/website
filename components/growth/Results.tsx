import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Container } from "../Container";
import { caseStudy } from "@/content/site";

/** The screenshot slot only renders once the file exists. */
const hasScreenshot = existsSync(
  join(process.cwd(), "public", "images", caseStudy.screenshot),
);

/** One case study: our own site work. No client names, no testimonials. */
export function Results() {
  return (
    <section id="results" className="scroll-mt-6 border-t rule bg-bone py-20 md:py-28" aria-label="Results">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={hasScreenshot ? "lg:col-span-5" : "lg:col-span-6"}>
            <p className="label text-stone-ink">{caseStudy.label}</p>
            <h2 className="display mt-6 text-[clamp(2rem,6vw,4.5rem)]">{caseStudy.title}</h2>
            <p className="measure mt-8 text-lg text-obsidian/85">{caseStudy.body}</p>
          </div>

          {hasScreenshot ? (
            <figure className="lg:col-span-7">
              {/* Browser frame: a hairline chrome bar with three square dots. */}
              <div className="border border-obsidian/45 bg-bone">
                <div className="flex items-center gap-2 border-b rule px-4 py-3">
                  <span className="block h-2.5 w-2.5 bg-obsidian/25" />
                  <span className="block h-2.5 w-2.5 bg-obsidian/25" />
                  <span className="block h-2.5 w-2.5 bg-obsidian/25" />
                  <span className="ml-3 h-5 flex-1 border rule" />
                </div>
                <div className="relative aspect-16/10 w-full overflow-hidden">
                  <Image
                    src={`/images/${caseStudy.screenshot}`}
                    alt="The rebuilt real estate site, home page"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </figure>
          ) : null}
        </div>

        <dl className="mt-14 grid gap-px border-t rule sm:grid-cols-3">
          {caseStudy.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`border-b rule py-6 sm:border-b-0 ${
                index < caseStudy.facts.length - 1 ? "sm:border-r sm:pr-6" : ""
              } ${index > 0 ? "sm:pl-6" : ""}`}
            >
              <dd className="heading text-3xl">{fact.value}</dd>
              <dt className="label mt-3 text-stone-ink">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
