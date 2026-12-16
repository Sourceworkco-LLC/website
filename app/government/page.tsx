import type { Metadata } from "next";
import { HeroCinematic } from "@/components/HeroCinematic";
import { CredentialStrip } from "@/components/CredentialStrip";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { BrandMoment } from "@/components/BrandMoment";
import { ProcessSequence } from "@/components/ProcessSequence";
import { ImageBreak } from "@/components/ImageBreak";
import { Principles } from "@/components/Principles";
import { HomeIntake } from "@/components/HomeIntake";
import { GovernmentNav } from "@/components/GovernmentNav";
import { Section, SectionLabel } from "@/components/Section";
import { CredentialCard } from "@/components/CredentialCard";
import { QuickReference } from "@/components/QuickReference";
import { engagement, registration, vehicles, site } from "@/content/site";

const title = `Government Contracting | ${site.tagline}`;
const description = `Sourcework LLC is an active SAM.gov registered small business. UEI ${registration.uei}, CAGE ${registration.cage}, Nashville, Tennessee, nationwide service. Capabilities, capability statement, and RFQ intake.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/government" },
  openGraph: { title: `${title} | ${site.name}`, description, url: "/government" },
  twitter: { title: `${title} | ${site.name}`, description },
};

/**
 * Government contracting. Everything that used to be the home page, plus the
 * contracting officer reference, in one section of its own.
 */
export default function GovernmentPage() {
  return (
    <>
      <GovernmentNav current="/government" />
      <HeroCinematic />
      <CredentialStrip />
      <CapabilityGrid />
      <BrandMoment />
      <ProcessSequence />
      <ImageBreak slot="breakTerminal" statement="The right capability. Wherever it lives." />

      <Section id="registration" className="scroll-mt-6" label="Registration">
        <SectionLabel>Registration</SectionLabel>
        <h2 className="heading mt-6 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Registered, and ready to quote.
        </h2>
        <p className="measure mt-6 mb-12 text-obsidian/85">
          Sourcework LLC is registered in Tennessee and active in SAM.gov for
          all awards, UEI {registration.uei}, CAGE {registration.cage}. We hold
          no socioeconomic certifications, no contract vehicles, and no federal
          past performance to date.
        </p>
        <CredentialCard />
      </Section>

      <Section className="border-t rule" label="Quick reference">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <SectionLabel>Quick reference</SectionLabel>
            <h2 className="heading mt-6 text-[clamp(1.5rem,3vw,2.25rem)]">
              Company data.
            </h2>
            <p className="measure mt-6 text-obsidian/80">
              Verified against the SAM.gov record. Anything marked not yet
              published is exactly that, and stays off this page until it is
              issued.
            </p>
            <p className="measure mt-6 text-sm text-obsidian/70">
              No socioeconomic certifications, no contract vehicles, no federal
              past performance to date. Registration is for all awards.
            </p>
            <p className="measure mt-6 text-sm text-obsidian/70">
              Solicitations are acknowledged the same business day, with a direct
              answer on whether we are quoting.
            </p>
          </div>

          <div className="md:col-span-8">
            <QuickReference />
          </div>
        </div>
      </Section>

      <Section className="bg-evergreen text-bone" label="How to engage">
        <SectionLabel tone="dark">How to engage</SectionLabel>
        <h2 className="heading mt-6 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Contract vehicles and inquiries.
        </h2>

        <div className="mt-16 grid gap-px border-t rule-on-dark sm:grid-cols-2">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.title}
              className="border-b rule-on-dark py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <h3 className="heading text-xl">{vehicle.title}</h3>
              <p className="mt-4 text-sm text-bone/75">{vehicle.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t rule" label="From solicitation to closeout">
        <SectionLabel>From solicitation to closeout</SectionLabel>
        <h2 className="heading mt-6 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          How we work with agencies.
        </h2>

        <div className="mt-16 grid gap-px border-t rule sm:grid-cols-2 lg:grid-cols-5">
          {engagement.map((stage, index) => (
            <div
              key={stage.title}
              className={`border-b rule py-8 lg:border-b-0 lg:py-10 ${
                index < engagement.length - 1 ? "lg:border-r lg:pr-6" : ""
              } ${index > 0 ? "lg:pl-6" : ""}`}
            >
              <h3 className="heading text-lg">{stage.title}</h3>
              <p className="mt-4 text-sm text-obsidian/75">{stage.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Principles />
      <HomeIntake />
    </>
  );
}
