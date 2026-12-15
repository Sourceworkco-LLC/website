import { Container } from "../Container";
import { IntakeForm } from "../forms/IntakeForm";
import { AuditPrefill } from "./AuditPrefill";
import { auditForm } from "@/content/forms";
import { site } from "@/content/site";

/** Closing call to action and the free audit form. */
export function AuditIntake() {
  return (
    <section
      id="audit"
      className="scroll-mt-6 border-t rule bg-bone py-20 md:py-28"
      aria-label="Request a free audit"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-stone-ink">Free audit</p>
            <h2 className="heading mt-5 text-[clamp(1.875rem,4.5vw,3rem)]">
              Request a free audit.
            </h2>
            <p className="measure mt-6 text-obsidian/80">
              We review your website, your Google presence, and your reviews,
              then send back what is working, what is missing, and what we
              would fix first. No obligation.
            </p>

            <ul className="mt-10 space-y-3 border-t rule pt-6 text-sm text-obsidian/75">
              <li>A reply from a real person, not an automated sequence.</li>
              <li>Plain language, no jargon.</li>
              <li>
                Prefer email? Write to{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-obsidian underline underline-offset-4 hover:text-evergreen"
                >
                  {site.email}
                </a>
                .
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-obsidian/45 p-6 md:p-8">
              <IntakeForm
                formType="audit"
                groups={auditForm}
                submitLabel="Request my free audit"
                successTitle="Request received."
                successBody={`Thanks. You will hear back from ${site.email} with next steps for your audit.`}
              />
              <AuditPrefill />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
