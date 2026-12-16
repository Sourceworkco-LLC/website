import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Mark } from "@/components/Mark";
import { ClosingCTA } from "@/components/ClosingCTA";
import { cta, founder, site } from "@/content/site";

const description =
  "About Sourcework LLC, a Nashville company that helps Middle Tennessee practices and service businesses get found online, and a registered government contractor.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${site.name}`, description, url: "/about" },
};

/** The headshot slot only renders once the file exists. */
const hasHeadshot = existsSync(join(process.cwd(), "public", "images", founder.headshot));

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="The work behind the work."
        intro="Sourcework is a Nashville company. We help local practices and service businesses get found, get chosen, and get booked, and we take on government contracting work as a registered small business."
      />

      <section className="bg-bone py-16 md:py-24" aria-label="The idea">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="measure space-y-6 text-lg text-obsidian/85">
                <p>
                  A clinic needs new patients. A contractor needs the phone to
                  ring. A facility needs work. An agency needs a problem solved.
                </p>
                <p>
                  The pieces to solve it almost always exist already. They are
                  just scattered. The website is with one vendor. The Google
                  profile was set up years ago and forgotten. Reviews come in
                  when they come in. Calls after five go to voicemail.
                </p>
                <p className="heading text-2xl text-obsidian">
                  Someone has to pull the pieces together, keep them working,
                  and make the outcome happen.
                </p>
                <p>That is the work behind the work. That is the company.</p>
              </div>
            </div>

            {/* Brand graphic: the interlocking brackets on Evergreen. */}
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative flex aspect-4/5 w-full items-center justify-center overflow-hidden bg-evergreen text-bone">
                <Mark className="h-auto w-1/2" />
                <div aria-hidden="true" className="absolute inset-6 border rule-on-dark" />
                <p className="label absolute bottom-10 left-10 text-bone/60">Sourcework</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-obsidian py-20 text-bone md:py-28" aria-label="The name">
        <Container>
          <p className="label text-bone/60">The name</p>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="border-t rule-on-dark pt-8">
              <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Source</h2>
              <p className="mt-6 text-lg text-bone/80">
                Find the right capability. The product, the supplier, the
                specialist, the solution.
              </p>
            </div>
            <div className="border-t rule-on-dark pt-8">
              <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Work</h2>
              <p className="mt-6 text-lg text-bone/80">
                Put it into action. Assemble it, coordinate it, deliver it,
                stand behind it.
              </p>
            </div>
          </div>
          <p className="heading mt-16 max-w-3xl text-[clamp(1.5rem,3.5vw,2.5rem)]">
            {site.belief}
          </p>
        </Container>
      </section>

      <section className="bg-bone py-20 md:py-28" aria-label="Where we are">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="label text-stone-ink">Where we are</p>
              <h2 className="heading mt-5 text-[clamp(1.75rem,3.5vw,2.5rem)]">
                A Nashville company, small by design.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="measure text-obsidian/85">
                Most of our work today is local growth for {site.region}{" "}
                businesses: websites, Google presence, AI search visibility,
                reviews, and after-hours booking. Our government work runs on the
                same habits: read the scope, verify before promising anything,
                and stay accountable through delivery.
              </p>

            </div>
          </div>
        </Container>
      </section>

      <section className="border-t rule bg-bone py-20 md:py-28" aria-label={founder.heading}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {hasHeadshot ? (
              <div className="lg:col-span-4">
                <div className="relative aspect-4/5 w-full max-w-sm overflow-hidden bg-evergreen">
                  <Image
                    src={`/images/${founder.headshot}`}
                    alt={`${site.contactName}, ${site.contactTitle} of ${site.name}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : null}
            <div className={hasHeadshot ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8"}>
              <p className="label text-stone-ink">{founder.heading}</p>
              <p className="heading mt-6 max-w-3xl text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug">{founder.body}</p>
            </div>
          </div>
        </Container>
      </section>

      <ClosingCTA
        heading="Want to see where you stand?"
        body="Start with a free audit of your website, Google presence, and reviews."
        primary={cta.audit}
        secondary={{ label: "Government contracting", href: "/government" }}
      />
    </>
  );
}
