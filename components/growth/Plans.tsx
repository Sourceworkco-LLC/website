import { Container } from "../Container";
import { PlanButton } from "./PlanButton";
import { addOns, cta, customPlan, plans, plansNote } from "@/content/site";

const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/**
 * Monthly plans and add-ons. The only place on the site that shows a price:
 * monthly "from" figures on the plans, fixed prices on the add-ons. Setup is
 * quoted after the audit and never shown.
 */
export function Plans() {
  return (
    <section id="plans" className="scroll-mt-6 bg-bone py-20 md:py-28" aria-label="Plans">
      <Container>
        <p className="label text-stone-ink">Plans</p>
        <h2 className="heading mt-5 max-w-3xl text-[clamp(1.875rem,4.5vw,3rem)]">
          Pick the pace. We handle the work.
        </h2>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => {
            const recommended = "recommended" in plan && plan.recommended;
            return (
              <li
                key={plan.slug}
                className={`flex flex-col p-6 md:p-8 ${
                  recommended
                    ? "border border-evergreen bg-evergreen text-bone"
                    : "border border-obsidian/45"
                }`}
              >
                <div className="flex min-h-7 items-center justify-between gap-4">
                  <h3 className="heading text-2xl uppercase tracking-[0.08em]">{plan.name}</h3>
                  {recommended ? (
                    <span className="label bg-copper px-2.5 py-1.5 text-bone">
                      Recommended
                    </span>
                  ) : null}
                </div>

                <p className="mt-6 flex items-baseline gap-2">
                  <span className={`label ${recommended ? "text-bone/70" : "text-stone-ink"}`}>
                    From
                  </span>
                  <span className="display text-[2.5rem] leading-none">
                    {price.format(plan.price)}
                  </span>
                  <span className={recommended ? "text-bone/75" : "text-obsidian/80"}>/mo</span>
                </p>

                <p className={`mt-4 ${recommended ? "text-bone/85" : "text-obsidian/80"}`}>
                  {plan.summary}
                </p>

                <ul
                  className={`mt-8 flex-1 border-t pt-2 ${recommended ? "rule-on-dark" : "rule"}`}
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex gap-3 border-b py-3 text-base ${
                        recommended ? "rule-on-dark text-bone/90" : "rule text-obsidian/85"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[0.6em] block h-px w-3 shrink-0 ${
                          recommended ? "bg-bone" : "bg-obsidian"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <PlanButton
                    plan={plan.name}
                    label={cta.audit.label}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        {/* Add-ons: full width, bordered, available on any plan. */}
        <div className="mt-5 border border-obsidian/45 p-6 md:p-10">
          <p className="label text-stone-ink">{addOns.label}</p>
          <h3 className="heading mt-5 text-[clamp(1.5rem,3vw,2.25rem)]">{addOns.heading}</h3>
          <ul className="rule mt-8 grid border-t lg:grid-cols-2 lg:gap-x-12">
            {addOns.items.map((item) => (
              <li
                key={item.name}
                className="rule flex items-baseline justify-between gap-6 border-b py-4"
              >
                <span className="text-obsidian/85">
                  {item.name}
                  {"detail" in item ? (
                    <span className="block text-sm text-obsidian/70">{item.detail}</span>
                  ) : null}
                </span>
                <span className="shrink-0 text-right font-medium text-obsidian">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Custom work: full width, Obsidian, no price. */}
        <div className="mt-5 bg-obsidian p-6 text-bone md:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="label text-bone/60">{customPlan.label}</p>
              <h3 className="heading mt-5 text-[clamp(1.5rem,3vw,2.25rem)]">
                {customPlan.heading}
              </h3>
              <p className="measure mt-5 text-bone/80">{customPlan.body}</p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <PlanButton
                plan={customPlan.slug}
                label={customPlan.action}
                className="w-full lg:w-auto"
                srLabel="custom project"
              />
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-obsidian/80">{plansNote}</p>
      </Container>
    </section>
  );
}
