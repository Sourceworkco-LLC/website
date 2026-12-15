import Link from "next/link";
import { Container } from "./Container";
import { governmentNav } from "@/content/site";

/**
 * Section navigation for /government and its pages. The header nests the same
 * links under Government on desktop; this band keeps them one tap away on
 * phones, where the header has no dropdown.
 */
export function GovernmentNav({ current }: { current: string }) {
  return (
    <nav aria-label="Government" className="border-b rule bg-bone">
      <Container>
        <ul className="flex gap-x-6 overflow-x-auto py-4 lg:gap-x-8">
          <li className="label shrink-0 text-obsidian">Government</li>
          {governmentNav.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={item.href === current ? "page" : undefined}
                className={`label transition-colors hover:text-obsidian ${
                  item.href === current
                    ? "text-obsidian underline underline-offset-4"
                    : "text-stone-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
