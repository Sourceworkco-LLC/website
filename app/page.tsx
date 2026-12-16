import type { Metadata } from "next";
import { GrowthHero } from "@/components/growth/GrowthHero";
import { Services } from "@/components/growth/Services";
import { HowItWorks } from "@/components/growth/HowItWorks";
import { Plans } from "@/components/growth/Plans";
import { Results } from "@/components/growth/Results";
import { AiSearch } from "@/components/growth/AiSearch";
import { Audiences } from "@/components/growth/Audiences";
import { Faq } from "@/components/growth/Faq";
import { AuditIntake } from "@/components/growth/AuditIntake";
import { customPlan, faqs, growthServices, plans, registration, site } from "@/content/site";

const title = "Sourcework | Websites, Google and Reviews for Middle Tennessee Businesses";
const description =
  "Get found, get chosen, get booked. Websites, Google Business Profile, AI search visibility, reviews, and after-hours booking for local practices and service businesses in Middle Tennessee.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { title, description },
};

const orgId = `${site.url}/#organization`;

/**
 * Organization, Service, Offer, and FAQPage schema. The custom Offer has no
 * price: custom work is quoted after scoping. No telephone property: no phone
 * number is published anywhere on this site, structured data included.
 */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.legalName,
      alternateName: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      logo: `${site.url}/brand/lockup-horizontal-obsidian.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nashville",
        addressRegion: "TN",
        addressCountry: "US",
      },
      areaServed: { "@type": "Place", name: "Middle Tennessee" },
      identifier: [
        { "@type": "PropertyValue", name: "UEI", value: registration.uei },
        { "@type": "PropertyValue", name: "CAGE", value: registration.cage },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          availableLanguage: "English",
        },
      ],
    },
    ...growthServices.map((service) => ({
      "@type": "Service",
      "@id": `${site.url}/#service-${service.slug}`,
      name: service.title,
      description: service.body,
      serviceType: service.title,
      provider: { "@id": orgId },
      areaServed: { "@type": "Place", name: "Middle Tennessee" },
    })),
    {
      "@type": "Service",
      "@id": `${site.url}/#plans`,
      name: "Local growth monthly plans",
      description:
        "Monthly website, local search, AI search, and review management plans for local businesses.",
      provider: { "@id": orgId },
      areaServed: { "@type": "Place", name: "Middle Tennessee" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Monthly plans",
        itemListElement: [
          ...plans.map((plan) => ({
            "@type": "Offer",
            name: `${plan.name} plan`,
            description: plan.summary,
            url: `${site.url}/#plans`,
            seller: { "@id": orgId },
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: plan.price,
              priceCurrency: "USD",
              unitCode: "MON",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
          })),
          {
            "@type": "Offer",
            name: "Custom project",
            description: customPlan.body,
            url: `${site.url}/#plans`,
            seller: { "@id": orgId },
            availability: "https://schema.org/InStock",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

/**
 * Home. Local growth services lead. Government contracting lives at
 * /government and is one click away in the header.
 */
export default function HomePage() {
  return (
    <>
      <GrowthHero />
      <Audiences />
      <Services />
      <AiSearch />
      <Results />
      <HowItWorks />
      <Plans />
      <Faq />
      <AuditIntake />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
