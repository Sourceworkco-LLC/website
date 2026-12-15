import { Container } from "../Container";
import { growthServices } from "@/content/site";

/** What we do, as six cards in the order they matter to a local business. */
export function Services() {
  return (
    <section id="services" className="scroll-mt-6 bg-bone py-20 md:py-28" aria-label="Services">
      <Container>
        <p className="label text-stone-ink">Services</p>
        <h2 className="heading mt-5 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Everything a local business needs to be found online, handled for you.
        </h2>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {growthServices.map((service, index) => (
            <li
              key={service.slug}
              className="flex flex-col border border-obsidian/45 p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label text-stone-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {"optional" in service && service.optional ? (
                  <span className="label border border-obsidian/45 px-2 py-1 text-stone-ink">
                    Optional add-on
                  </span>
                ) : null}
              </div>
              <h3 className="heading mt-8 text-xl md:text-2xl">{service.title}</h3>
              <p className="mt-4 text-obsidian/80">{service.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
