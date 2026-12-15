import { Container } from "../Container";
import { ActionLink } from "../ActionLink";
import { Mark } from "../Mark";
import { cta, growthHero } from "@/content/site";

/**
 * Home hero. Type on Obsidian, the interlocking brackets set large as the one
 * graphic element. The label, headline, and subhead reveal on load; the
 * buttons and trust line do not animate, so they are usable immediately.
 */
export function GrowthHero() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian text-bone">
      <Mark
        className="pointer-events-none absolute -right-16 top-1/2 -z-10 hidden h-[30rem] w-auto -translate-y-1/2 text-bone/[0.05] lg:block"
      />
      <Container>
        <div className="py-20 md:py-28 lg:py-36">
          <p className="label reveal reveal-1 text-bone/70">{growthHero.label}</p>

          <h1 className="display reveal reveal-2 mt-8 max-w-5xl text-[clamp(2.75rem,9vw,7rem)]">
            {growthHero.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="reveal reveal-3 measure mt-8 text-lg text-bone/85 sm:text-xl">
            {growthHero.subhead}
          </p>

          {/* No entrance animation: the actions and trust line show on first paint. */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ActionLink href={cta.audit.href} tone="dark">
              {cta.audit.label}
            </ActionLink>
            <ActionLink href={cta.howItWorks.href} tone="dark" variant="outline">
              {cta.howItWorks.label}
            </ActionLink>
          </div>

          <p className="mt-6 text-sm text-bone/70">{growthHero.reassurance}</p>
        </div>
      </Container>
    </section>
  );
}
