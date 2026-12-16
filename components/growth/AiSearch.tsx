import { Container } from "../Container";
import { ActionLink } from "../ActionLink";
import { aiSearch, cta } from "@/content/site";

/** AI search visibility, on its own dark band. */
export function AiSearch() {
  return (
    <section id="ai-search" className="scroll-mt-6 bg-obsidian py-20 text-bone md:py-28" aria-label="AI search">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="label text-bone/70">{aiSearch.label}</p>
            <h2 className="display mt-6 text-[clamp(2rem,5vw,3.75rem)]">{aiSearch.heading}</h2>
            <p className="measure mt-8 text-lg text-bone/85">{aiSearch.body}</p>
            <div className="mt-10">
              <ActionLink href={cta.audit.href} tone="dark">
                {cta.audit.label}
              </ActionLink>
            </div>
          </div>

          <ol className="self-end border-t rule-on-dark lg:col-span-5 lg:col-start-8">
            {aiSearch.points.map((point, index) => (
              <li key={point} className="flex gap-6 border-b rule-on-dark py-6">
                <span className="label pt-1 text-bone/60">{String(index + 1).padStart(2, "0")}</span>
                <span className="heading text-xl">{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
