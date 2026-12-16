import { Container } from "../Container";
import { audiences, site } from "@/content/site";

/** Who we work with. Categories, never client names. */
export function Audiences() {
  return (
    <section className="bg-bone py-20 md:py-28" aria-label="Who we work with">
      <Container>
        <p className="label text-stone-ink">Who we work with</p>
        <h2 className="heading mt-5 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Local businesses across {site.region}.
        </h2>

        <ul className="mt-14 grid gap-px border-t rule md:grid-cols-3">
          {audiences.map((audience, index) => (
            <li
              key={audience.title}
              className={`border-b rule py-8 md:border-b-0 md:py-10 ${
                index < audiences.length - 1 ? "md:border-r md:pr-8" : ""
              } ${index > 0 ? "md:pl-8" : ""}`}
            >
              <h3 className="heading text-2xl">{audience.title}</h3>
              <p className="mt-4 text-obsidian/85">{audience.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
