import { Container } from "../Container";
import { ActionLink } from "../ActionLink";
import { HeroCards } from "./HeroCards";
import { cta, growthHero } from "@/content/site";

/**
 * Home hero. Type on Obsidian with three interface cards beside it on
 * desktop, stacked under the headline on phones.
 *
 * The label, headline, and subhead reveal on load. The buttons and trust
 * line do not animate, so they are visible and usable immediately.
 */
export function GrowthHero() {
  return (
    <section className="bg-obsidian text-bone">
      <Container>
        <div className="grid gap-x-12 gap-y-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="lg:col-span-7 lg:row-start-1">
            <p className="label reveal reveal-1 text-bone/70">{growthHero.label}</p>
            <h1 className="display reveal reveal-2 mt-8 text-[clamp(2.75rem,8vw,6.25rem)]">
              {growthHero.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <HeroCards />
          </div>

          <div className="lg:col-span-7 lg:row-start-2">
            <p className="reveal reveal-3 measure text-lg text-bone/85 sm:text-xl">
              {growthHero.subhead}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ActionLink href={cta.audit.href} tone="dark">
                {cta.audit.label}
              </ActionLink>
              <ActionLink href={cta.howItWorks.href} tone="dark" variant="outline">
                {cta.howItWorks.label}
              </ActionLink>
            </div>

            <p className="mt-6 text-sm text-bone/75">{growthHero.reassurance}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
