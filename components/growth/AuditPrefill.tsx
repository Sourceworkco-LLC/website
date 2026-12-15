"use client";

import { useEffect } from "react";
import { customPlan, plans } from "@/content/site";

export const AUDIT_PLAN_EVENT = "sourcework:plan";

/** The audit form field the plan name is written into. */
const FIELD_ID = "audit-help";

/** The sentence written into the field for a plan name or slug. */
function sentenceFor(plan: string) {
  const key = plan.toLowerCase();
  if (key === customPlan.slug) return customPlan.prefill;
  const match = plans.find((item) => item.slug === key || item.name.toLowerCase() === key);
  return match ? `I am interested in the ${match.name} plan.` : null;
}

function fill(plan: string, focus: boolean) {
  const sentence = sentenceFor(plan);
  if (!sentence) return;

  const field = document.getElementById(FIELD_ID) as HTMLTextAreaElement | null;
  if (!field) return;

  field.value = sentence;
  if (focus) {
    // Wait for the smooth scroll to land before moving focus.
    window.setTimeout(() => {
      field.focus({ preventScroll: true });
      field.setSelectionRange(field.value.length, field.value.length);
    }, 450);
  }
}

/**
 * Prefills the audit form from a plan button, or from ?plan= on load so a
 * shared or no-JavaScript link lands with the plan already named.
 */
export function AuditPrefill() {
  useEffect(() => {
    const fromQuery = new URLSearchParams(window.location.search).get("plan");
    if (fromQuery) fill(fromQuery, false);

    const onPlan = (event: Event) => fill(String((event as CustomEvent).detail ?? ""), true);
    window.addEventListener(AUDIT_PLAN_EVENT, onPlan);
    return () => window.removeEventListener(AUDIT_PLAN_EVENT, onPlan);
  }, []);

  return null;
}
