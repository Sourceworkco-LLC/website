import { Container } from "../Container";
import { faqs } from "@/content/site";

/**
 * Questions owners ask before an audit. Native disclosure elements, so it
 * works without JavaScript. FAQPage schema for this list is on the home page.
 */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-6 border-t rule bg-bone py-20 md:py-28" aria-label="Questions">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label text-stone-ink">Questions</p>
            <h2 className="heading mt-5 text-[clamp(1.875rem,4.5vw,3rem)]">
              Before you ask.
            </h2>
          </div>

          <div className="border-t rule lg:col-span-8">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b rule">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="heading text-lg md:text-xl">{faq.q}</h3>
                  <span aria-hidden="true" className="relative block h-3 w-3 shrink-0">
                    <span className="absolute left-0 top-1/2 block h-px w-3 bg-obsidian" />
                    <span className="absolute left-1/2 top-0 block h-3 w-px bg-obsidian transition-transform duration-200 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="measure pb-6 text-obsidian/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
