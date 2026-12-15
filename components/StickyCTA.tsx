"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cta } from "@/content/site";

/** Phone-only. Hidden wherever a form is already the point of the page. */
const hiddenOn = ["/contact", "/government/rfq", "/government/suppliers", "/government/teaming"];

export function StickyCTA() {
  const pathname = usePathname();
  if (hiddenOn.includes(pathname)) return null;

  // The government section keeps its own primary action.
  const action = pathname.startsWith("/government") ? cta.rfq : cta.audit;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bone/15 bg-obsidian/95 backdrop-blur-sm lg:hidden">
      <div
        className="px-4 pt-3"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <Link
          href={action.href}
          className="label flex min-h-12 items-center justify-center bg-copper px-6 py-3 text-bone hover:bg-copper-deep"
        >
          {action.label}
        </Link>
      </div>
    </div>
  );
}
