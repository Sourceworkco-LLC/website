"use client";

import { AUDIT_PLAN_EVENT } from "./AuditPrefill";

/**
 * Opens the audit form with the plan named in "What you want help with".
 *
 * A real link underneath (/?plan=chosen#audit), so it still works with
 * JavaScript off or opened in a new tab: AuditPrefill reads the query on load.
 * With JavaScript, it fills the field in place and scrolls to the form.
 */
export function PlanButton({
  plan,
  label,
  tone,
  className = "w-full",
  srLabel,
}: {
  plan: string;
  label: string;
  tone: "light" | "dark";
  className?: string;
  /** Screen reader suffix naming what the button is for. */
  srLabel?: string;
}) {
  const href = `/?plan=${encodeURIComponent(plan.toLowerCase())}#audit`;
  const style =
    tone === "dark"
      ? "bg-bone text-obsidian hover:bg-stone"
      : "bg-obsidian text-bone hover:bg-evergreen";

  return (
    <a
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        const target = document.getElementById("audit");
        if (!target) return;
        event.preventDefault();
        window.history.replaceState(null, "", href);
        window.dispatchEvent(new CustomEvent(AUDIT_PLAN_EVENT, { detail: plan }));
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`label inline-flex min-h-12 ${className} items-center justify-center px-8 py-4 transition-colors duration-200 ${style}`}
    >
      {label}
      <span className="sr-only">, {srLabel ?? `${plan} plan`}</span>
    </a>
  );
}
