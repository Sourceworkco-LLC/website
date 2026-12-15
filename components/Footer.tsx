import Link from "next/link";
import { Container } from "./Container";
import { Lockup } from "./Lockup";
import { cta, governmentNav, registration, site } from "@/content/site";

const siteLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#ai-search", label: "AI Search" },
  { href: "/#results", label: "Results" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#plans", label: "Plans" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "text-sm text-bone/85 underline-offset-4 transition-colors hover:text-bone hover:underline";

/** Footer on Evergreen. All text is Bone: Obsidian on Evergreen fails AA. */
export function Footer() {
  return (
    <footer className="bg-evergreen text-bone">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <Lockup href={null} className="text-bone" />
            <p className="heading mt-8 text-xl text-bone">
              Get found. Get chosen. Get booked.
            </p>
            <p className="mt-3 max-w-xs text-sm text-bone/70">
              Local growth for practices and service businesses in {site.region}.
            </p>
            <Link
              href={cta.audit.href}
              className="label mt-8 inline-flex min-h-12 items-center bg-copper px-6 py-3 text-bone transition-colors hover:bg-copper-deep"
            >
              {cta.audit.label}
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
            <nav aria-label="Footer">
              <h2 className="label text-bone/70">Site</h2>
              <ul className="mt-4 space-y-2">
                {siteLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="label text-bone/70">Government</h2>
              <ul className="mt-4 space-y-2">
                {governmentNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={cta.capabilities.href} download className={linkClass}>
                    Capability statement
                  </a>
                </li>
              </ul>
              <dl className="mt-6 space-y-1 text-xs text-bone/70">
                <div className="flex gap-3">
                  <dt className="label text-bone/50">UEI</dt>
                  <dd className="code">{registration.uei}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="label text-bone/50">CAGE</dt>
                  <dd className="code">{registration.cage}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="label text-bone/70">Contact</h2>
              <ul className="mt-4 space-y-2 text-sm text-bone/85">
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
                <li>{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t rule-on-dark py-8">
          <p className="label text-bone/70">
            &copy; {new Date().getFullYear()} {site.legalName}
          </p>
        </div>
      </Container>
    </footer>
  );
}
