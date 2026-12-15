import Link from "next/link";
import { Container } from "./Container";
import { Lockup } from "./Lockup";
import { cta, nav } from "@/content/site";

const linkClass = "label text-obsidian/70 transition-colors hover:text-obsidian";

/**
 * Header on Bone. No JavaScript: the nav wraps beneath the lockup on small
 * screens rather than hiding behind a toggle, so every destination and the
 * primary action stay one tap away at 360px.
 *
 * Government nests its pages in a dropdown on desktop, opened by hover or
 * keyboard focus. On phones the Government pages carry their own section nav.
 */
export function Header() {
  return (
    <header className="relative z-30 border-b rule bg-bone">
      <Container>
        <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:py-6">
          <Lockup />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:gap-x-8">
            <nav aria-label="Primary">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-6">
                {nav.map((item) => (
                  <li key={item.href} className="group relative">
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                      {item.children ? (
                        <span aria-hidden="true" className="ml-1.5 hidden lg:inline">
                          &#9662;
                        </span>
                      ) : null}
                    </Link>

                    {item.children ? (
                      <div className="invisible absolute left-0 top-full hidden pt-4 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 lg:block">
                        <ul className="min-w-56 border border-obsidian/45 bg-bone py-2">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="label block px-5 py-2.5 text-obsidian/70 transition-colors hover:bg-obsidian hover:text-bone focus-visible:bg-obsidian focus-visible:text-bone"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href={cta.audit.href}
              className="label inline-flex min-h-11 items-center bg-obsidian px-5 py-3 text-bone transition-colors duration-200 hover:bg-evergreen"
            >
              {cta.audit.label}
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
