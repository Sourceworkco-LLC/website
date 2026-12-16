import { Container } from "../Container";
import { ActionLink } from "../ActionLink";
import { cta, growthSteps } from "@/content/site";

/** Three steps, read left to right along one hairline. */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-6 bg-evergreen py-20 text-bone md:py-28"
      aria-label="How it works"
    >
      <Container>
        <p className="label text-bone/60">How it works</p>
        <h2 className="heading mt-5 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Start with an audit. Fix the gaps once. Keep growing every month.
        </h2>

        <ol className="mt-14 grid gap-px border-t rule-on-dark md:grid-cols-3">
          {growthSteps.map((step, index) => (
            <li
              key={step.step}
              className={`relative border-b rule-on-dark py-8 md:border-b-0 md:py-10 ${
                index < growthSteps.length - 1 ? "md:border-r md:pr-8" : ""
              } ${index > 0 ? "md:pl-8" : ""}`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 block h-px w-8 bg-bone ${index > 0 ? "md:left-8" : "left-0"}`}
              />
              <span className="label text-bone/60">{step.step}</span>
              <h3 className="heading mt-4 text-2xl">{step.title}</h3>
              <p className="mt-4 text-bone/80">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <ActionLink href={cta.audit.href} tone="dark">
            {cta.audit.label}
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
