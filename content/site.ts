/**
 * Single source of truth for site copy and structured content.
 *
 * There is no CMS. Everything a non-developer edits lives here as typed
 * constants. Page components read from this file and never hardcode copy.
 *
 * TWO STANDING RULES FOR THIS FILE
 *
 * 1. Nothing here may claim a capability, relationship, certification, award,
 *    or past performance that Sourcework has not established. Credibility on
 *    this site comes from registered facts and from how the work is run, never
 *    from implied scale.
 * 2. Company data is never invented. Anything not yet issued is marked
 *    `pending` and renders as a visible placeholder, so a contracting officer
 *    sees an honest gap rather than a fabricated value.
 */

export const site = {
  name: "Sourcework",
  legalName: "Sourcework LLC",
  domain: "sourceworkco.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sourceworkco.com",
  email: "ryan@sourceworkco.com",
  location: "Nashville, TN",
  serviceArea: "Nationwide",
  /**
   * No telephone number is published on this site. Confirmed decision: email
   * only. The wiring stays in place so it is a one-line change later. Set a
   * string here and the row appears in the government quick reference, on
   * /contact, and in the Organization schema. Null omits it everywhere.
   */
  phone: null as string | null,
  /** Named signatory. A quote from an unnamed company is a quote nobody owns. */
  contactName: "Ryan Boggs",
  contactTitle: "Founder",
  /** Primary brand line. The one thing to remember. */
  brandLine: "The work behind the work.",
  /** Government line. Shown on /government only. */
  tagline: "Complex Requirements. Real Outcomes.",
  belief: "Capability already exists. We find it and put it to work.",
  /** Sitewide description: the local growth offering leads. */
  description:
    "Websites, Google presence, reviews, and after-hours booking for local practices and service businesses in Middle Tennessee.",
  /** The original procurement description, used on /government. */
  governmentDescription:
    "The equipment, people, technology and freight behind a finished job rarely come from one place. Sourcework finds the capability, builds the commercial path, and puts it to work.",
  region: "Middle Tennessee",
} as const;

/** Government section pages. Nested under Government in the header. */
export const governmentNav = [
  { href: "/government", label: "Overview" },
  { href: "/government/capabilities", label: "Capabilities" },
  { href: "/government/rfq", label: "Submit an RFQ" },
  { href: "/government/suppliers", label: "Suppliers" },
  { href: "/government/teaming", label: "Teaming" },
] as const;

export type NavItem = {
  href: string;
  label: string;
  children?: readonly { href: string; label: string }[];
};

/** Home anchors in page order. */
export const nav: readonly NavItem[] = [
  { href: "/#services", label: "Services" },
  { href: "/#ai-search", label: "AI Search" },
  { href: "/#results", label: "Results" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#plans", label: "Plans" },
  { href: "/government", label: "Government", children: governmentNav },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Procurement-specific calls to action. No vague conversation starters. */
export const cta = {
  audit: { label: "Request a free audit", href: "/#audit" },
  howItWorks: { label: "See how it works", href: "/#how-it-works" },
  requirement: { label: "Send us a requirement", href: "/government/rfq" },
  rfq: { label: "Submit an RFQ", href: "/government/rfq" },
  capabilities: { label: "Download capabilities", href: "/capability-statement.pdf" },
  supplier: { label: "Become a Sourcework supplier", href: "/government/suppliers" },
  teaming: { label: "Discuss teaming", href: "/government/teaming" },
  reference: { label: "View government profile", href: "/government#registration" },
  explore: { label: "Explore capabilities", href: "/government/capabilities" },
  email: { label: "Email Sourcework", href: "mailto:ryan@sourceworkco.com" },
} as const;

/* ---------------------------------------------------------------------------
   Local growth services. The main offering, and the home page.

   Copy rules for this block: no testimonials, client names, or logos; no
   HIPAA or compliance claims; no phone number; no em dashes. Prices appear in
   the Plans section only: monthly "from" prices on the plans, and fixed prices
   on the add-ons. Setup fees are never published: they are quoted after the
   free audit.
--------------------------------------------------------------------------- */

export const growthHero = {
  label: "Local growth for Middle Tennessee",
  title: ["Get found.", "Get chosen.", "Get booked."],
  subhead:
    "More calls and bookings from Google and AI search, without managing any of it yourself.",
  reassurance: "Free audit. No obligation. A reply from a real person.",
} as const;

export const faqs = [
  {
    q: "Do I have to switch website platforms?",
    a: "No. We work in Squarespace, Wix, WordPress, Shopify, and custom sites. We only recommend a rebuild when the current site is holding you back.",
  },
  { q: "Who owns the website and content?", a: "You do. Everything we build is yours." },
  { q: "Is there a contract?", a: "Three months to start, then month to month." },
  {
    q: "How soon will I see results?",
    a: "Fixes show within weeks. Search and AI visibility build over three to six months.",
  },
  {
    q: "Do you work with medical practices?",
    a: "Yes. You approve all clinical copy before anything is published.",
  },
  {
    q: "What does the Free Visibility Audit include?",
    a: "A one-page scorecard covering your website, Google presence, and reviews, with the first fixes ranked.",
  },
] as const;

/** About page: who you work with. Headshot shows when /public/images/ryan.jpg exists. */
export const founder = {
  heading: "Who you work with",
  body: "Sourcework is run by Ryan Boggs in Nashville. He has spent more than a decade building a local service business that runs on referrals and search, and Sourcework applies the same playbook for other owners.",
  headshot: "ryan.jpg",
} as const;

export const growthServices = [
  {
    slug: "website",
    title: "Website build and care",
    body: "Fast, modern sites with ongoing updates handled for you.",
    includes: ["Website fixes and service pages", "Small site edits handled for you", "Full custom rebuild when needed"],
  },
  {
    slug: "google",
    title: "Google Business Profile and local search",
    body: "Show up when nearby customers search.",
    includes: ["Google Business Profile setup", "Weekly Google Business posts", "Directory listings"],
  },
  {
    slug: "ai-search",
    title: "AI search visibility",
    body: "Be the answer when people ask ChatGPT or Google AI.",
    includes: ["New search and AI answer pages every month", "Monthly visibility report"],
  },
  {
    slug: "reviews",
    title: "Reviews",
    body: "A simple system to earn more reviews and respond to them.",
    includes: ["Review request system", "Drafted review replies"],
  },
  {
    slug: "after-hours",
    title: "After-hours call and booking capture",
    body: "Missed calls become booked appointments.",
    includes: ["Missed-call text back", "Calls answered and routed after hours"],
  },
  {
    slug: "social",
    title: "Social content support",
    body: "Posts and short videos that keep your business visible between visits.",
    includes: ["Posts and short videos every month", "Photo and video sessions on request"],
    optional: true,
  },
] as const;

export const growthSteps = [
  {
    step: "01",
    title: "Free Visibility Audit",
    body: "We review your site, Google presence, and reviews.",
  },
  {
    step: "02",
    title: "Foundation",
    body: "A one-time build that fixes the gaps.",
  },
  {
    step: "03",
    title: "Monthly plan",
    body: "Ongoing updates, content, and reporting.",
  },
] as const;

/**
 * Monthly plans. "From" prices only. Setup is never shown here: it is quoted
 * after the free audit. The middle plan is the recommended one.
 */
export const plans = [
  {
    slug: "found",
    name: "Found",
    price: 500,
    summary: "For getting the basics right.",
    features: [
      "Website fixes and up to 8 service pages",
      "Google Business Profile setup",
      "Directory listings",
      "Review request system",
      "2 site edits a month",
      "Monthly report",
    ],
  },
  {
    slug: "chosen",
    name: "Chosen",
    price: 1500,
    summary: "For growing steadily in search and AI answers.",
    recommended: true,
    features: [
      "Everything in Found",
      "Up to 12 service pages",
      "4 new search and AI answer pages a month",
      "Weekly Google Business posts",
      "Drafted review replies",
      "Missed-call text back",
      "Lead inbox: every call, form, and text in one place",
      "Quick site edits, 15 minutes or less each",
    ],
  },
  {
    slug: "booked",
    name: "Booked",
    price: 3000,
    summary: "For owners who want every lead answered.",
    features: [
      "Everything in Chosen",
      "8 new answer pages a month",
      "After-hours call and booking capture",
      "Instant text reply to every new lead",
      "Automatic follow-up for leads that go quiet",
      "Social content: 12 posts and 4 short videos a month",
      "Same-day priority edits",
    ],
  },
] as const;

/**
 * Add-ons. Available on any plan. Shown under the plan cards with a fixed
 * price, or "Quoted" when the work depends on scope.
 */
export const addOns = {
  label: "Add-ons",
  heading: "Add to any plan.",
  items: [
    { name: "Social content", detail: "8 posts and 2 short videos a month", price: "$600/mo" },
    {
      name: "Google Ads and Local Services Ads management",
      detail: "Ad spend separate",
      price: "$750/mo",
    },
    { name: "Email newsletter and text campaigns", price: "$400/mo" },
    { name: "Website chat with instant lead reply", price: "$300/mo" },
    { name: "Past customer win-back campaign", price: "$750 one time" },
    { name: "Extra city or service pages", price: "$250 each" },
    { name: "Full website rebuild", price: "Quoted after your audit" },
    { name: "Photo and video session", price: "Quoted per shoot" },
  ],
} as const;

/** The band under the plan cards, for work outside the three plans. No price. */
export const customPlan = {
  slug: "custom",
  name: "Custom",
  label: "Custom",
  heading: "Need something that is not on the list?",
  body: "AI assistants and automations, CRM setup, booking and intake integrations, multi-location rollouts, a one-time AI Search Report, and other one-time projects. Tell us what you need and we will scope it and quote it.",
  action: "Request a custom quote",
  prefill: "I am interested in a custom project.",
} as const;

export const plansNote =
  "One-time setup is quoted after your free audit. Three-month minimum, then month to month. Text, call, and email usage is billed at cost.";

/** The AI search band. */
export const aiSearch = {
  label: "AI search",
  heading: "Be the business ChatGPT recommends.",
  body: "More people now ask AI where to go instead of scrolling search results. We structure your site so ChatGPT, Google AI, and Perplexity can read it, trust it, and name you.",
  points: [
    "Clear answers to the questions customers ask.",
    "Structured data AI tools can read.",
    "Monthly tracking of how AI describes your business.",
  ],
} as const;

export const caseStudy = {
  label: "Results",
  title: "Our own proof.",
  /** Browser-framed screenshot. The slot hides until this file exists. */
  screenshot: "case-study.png",
  body: "We rebuilt a Middle Tennessee real estate site for search and AI visibility. In its first three weeks it brought in three organic inquiries: two buyers searching up to $3.5M and a listing opportunity near $2.8M. Some of them found the site through ChatGPT.",
  facts: [
    { value: "3 inquiries", label: "First 3 weeks" },
    { value: "$3.5M", label: "Top buyer budget" },
    { value: "ChatGPT", label: "Among the sources" },
  ],
} as const;

export const audiences = [
  {
    title: "Medical and wellness practices",
    body: "Dermatology, dental, chiropractic, physical therapy, med spa, and wellness clinics.",
  },
  {
    title: "Home service companies",
    body: "HVAC, plumbing, electrical, roofing, cleaning, and landscaping.",
  },
  {
    title: "Builders and contractors",
    body: "Custom builders, remodelers, and specialty trades.",
  },
] as const;

/**
 * Federal registration, verified against the SAM.gov record. Update the
 * expiration when the registration is renewed.
 */
export const registration = {
  legalName: "Sourcework LLC",
  statusLabel: "Active SAM.gov registration",
  uei: "Z7AZH895XD63",
  cage: "24SS2",
  businessType: "Small Business",
  headquarters: "Nashville, Tennessee",
  serviceArea: "Nationwide",
  purpose: "All Awards",
  expires: "August 28, 2027",
  state: "Tennessee",
  /** Public SAM.gov entity search, prefilled with the UEI, so a buyer can
      verify the registration against the source rather than take our word. */
  verifyUrl: "https://sam.gov/search/?index=ei&q=Z7AZH895XD63",
} as const;

/**
 * The contracting officer quick reference. `pending: true` renders a visible
 * placeholder instead of a value: replace the `value` and drop the flag as each
 * item is issued. `copy: true` adds a one-click copy control.
 */
export const quickReference = [
  { label: "Legal name", value: registration.legalName },
  { label: "UEI", value: registration.uei, copy: true },
  { label: "CAGE code", value: registration.cage, copy: true },
  { label: "SAM.gov registration", value: "Active", status: true },
  { label: "Purpose of registration", value: registration.purpose },
  { label: "Registration expires", value: registration.expires },
  { label: "Business type", value: registration.businessType },
  { label: "Primary NAICS", value: "Not yet published", pending: true },
  { label: "Additional NAICS", value: "Not yet published", pending: true },
  { label: "PSC codes", value: "Not yet published", pending: true },
  { label: "Location", value: registration.headquarters },
  { label: "Service area", value: registration.serviceArea },
  { label: "State of registration", value: registration.state },
  { label: "Contact", value: site.email, href: `mailto:${site.email}` },
  { label: "Point of contact", value: `${site.contactName}, ${site.contactTitle}` },
] as const;

/**
 * What Sourcework sources and coordinates.
 *
 * `blurb` is the single sentence used on the home grid. `detail` and `items`
 * belong to /government/capabilities.
 */
export const capabilities = [
  {
    slug: "products-and-equipment",
    title: "Products & Equipment",
    image: "products" as const,
    blurb: "Commercial products, materials and specialized equipment, sourced to specification.",
    items: ["Commercial products", "Industrial materials", "Specialized equipment", "Parts and consumables"],
    detail:
      "Most of what an agency or a contractor buys already exists somewhere. The work is finding the right version of it: the manufacturer who actually makes the part to spec, the distributor authorized to sell it, the lead time that fits the delivery date. We quote what we can deliver, and we say so when a specification and a schedule cannot both be met.",
  },
  {
    slug: "technology-and-digital",
    title: "Technology & Digital",
    image: "technology" as const,
    blurb: "Software, licensing, automation and the implementation that makes them usable.",
    items: ["Software", "Licensing", "Automation", "AI-enabled workflow", "Implementation", "Integration"],
    detail:
      "Technology arrives as a license, a contract, and a configuration problem. We source the first two and coordinate the third, including the integration and training work that decides whether anyone actually uses it. Scoped to the outcome, priced for the buying method, accountable past the purchase order.",
  },
  {
    slug: "logistics",
    title: "Logistics",
    image: "logistics" as const,
    blurb: "Freight, transportation and delivery coordination, to the site and the schedule.",
    items: ["Freight", "Transportation", "Delivery coordination", "Site scheduling"],
    detail:
      "A product that arrives late is a product that failed. We arrange freight, transportation, and site delivery as part of the job rather than as an afterthought, and we coordinate access, scheduling, and documentation so receiving is not a surprise on either end.",
  },
  {
    slug: "facilities-and-field-services",
    title: "Facilities & Field Services",
    image: "facilities" as const,
    blurb: "Qualified commercial providers for facility and field work, coordinated end to end.",
    items: ["Facilities support", "Field operations", "Site services", "Sustainment"],
    detail:
      "Field and facility work lives or dies on coordination: who is on site, when, with what credentials, and who documents it. We identify qualified providers, carry the scheduling and compliance paperwork, and report performance against the scope of work.",
  },
  {
    slug: "specialty-sourcing",
    title: "Specialty Sourcing",
    image: "specialty" as const,
    blurb: "When the obvious source is not the right source.",
    items: ["Obsolete and hard to find", "Long lead time", "Single source", "Short notice"],
    detail:
      "Obsolete parts. Single-source items. Something with a four-month lead time and a six-week deadline. These are the requests that go unanswered because they take real work to run down. They are the ones we want.",
  },
  {
    slug: "supplier-coordination",
    title: "Supplier Coordination",
    image: "products" as const,
    blurb: "One purchase order on your side. Many moving parts on ours.",
    items: ["Manufacturers", "Distributors", "Subcontractors", "Carriers"],
    detail:
      "A single line item can touch a manufacturer, a distributor, a carrier, and a field crew. You should not have to manage four relationships to close one. We hold the purchase orders, the schedule, and the accountability, and you hold one contract with us.",
  },
] as const;

/**
 * How the work runs. Genuinely sequential, so it is numbered.
 *
 * Kept to one line each: the home page carries the concept, /government
 * carries the detail. Do not grow these back into paragraphs.
 */
export const pipeline = [
  { step: "01", title: "Define", body: "We read the scope the way the evaluator will, and confirm what is actually being bought." },
  { step: "02", title: "Source", body: "We find the capability. Manufacturer, distributor, subcontractor, carrier, specialist." },
  { step: "03", title: "Validate", body: "Capacity, lead time, authorization to sell, compliance. Checked before anything is promised." },
  { step: "04", title: "Quote", body: "Priced for the buying method. Submitted complete, submitted on time." },
  { step: "05", title: "Execute", body: "Purchase orders, schedules, documentation, every party moving the same direction." },
  { step: "06", title: "Deliver", body: "Delivered against the line items, invoiced, supported through closeout." },
] as const;

/** How we work with agencies: from solicitation to closeout. */
export const engagement = [
  {
    title: "Requirement intake",
    body: "Solicitation, SOW, PWS, or an informal scope. We confirm what is being bought before anything is priced, and tell you quickly if we are not the right party.",
  },
  {
    title: "Sourcing and validation",
    body: "Commercial sources identified and checked against the requirement: capability, capacity, lead time, and authorization to sell what is specified.",
  },
  {
    title: "Compliant submission",
    body: "Built to the instructions. Required representations, certifications, formatting, and deadlines, without exception or improvisation.",
  },
  {
    title: "Award management",
    body: "Kickoff, purchase orders, schedule, and documentation. One point of contact from award through delivery.",
  },
  {
    title: "Fulfillment and closeout",
    body: "Delivery documented against the line items, invoiced through the required system, supported through acceptance and closeout.",
  },
] as const;

/** Contract vehicles and engagement paths on /government. */
export const vehicles = [
  {
    title: "RFQ",
    body: "Requests for quotation on commercial products, equipment, and services. Send the line items and the delivery window and we will quote against them.",
  },
  {
    title: "RFP",
    body: "Solicitations requiring a technical and price response. We respond to the instructions as written and carry performance accountability as prime.",
  },
  {
    title: "Simplified acquisitions",
    body: "Micro-purchase and simplified acquisition threshold buys, where a clean quote returned quickly is most of the decision.",
  },
  {
    title: "Subcontracting and teaming",
    body: "Inquiries from primes who need commercial sourcing, product fulfillment, technology sourcing, or logistics coordination on a scope they already hold.",
  },
] as const;

/** The brand moment. Used once, on the home page. Give it room. */
export const brandMoment = {
  heading: "Everything comes from somewhere.",
  items: ["The equipment.", "The materials.", "The technology.", "The expertise."],
  body: "Capability already exists. It is just scattered across companies that have never met.",
  close: "We find it and put it to work.",
} as const;

/** Why Sourcework. Three principles, no essay. */
export const principles = [
  {
    title: "Find the right source",
    body: "We do not start with a catalog. We start with the job, then go find who can actually do it.",
  },
  {
    title: "Verify before we commit",
    body: "Capacity, lead time, authorization, compliance. Confirmed before a number goes on paper.",
  },
  {
    title: "Own the outcome",
    body: "One contract, one point of contact, one party accountable through delivery and closeout.",
  },
] as const;

/** Where Sourcework contributes on a prime's scope. */
export const teamingRoles = [
  "Procurement and requirement analysis",
  "Commercial supplier identification and qualification",
  "Product fulfillment and delivery coordination",
  "Technology sourcing, licensing, and implementation support",
  "Logistics coordination",
  "Specialty and short-notice requirements",
] as const;

/** What Sourcework is looking for in a supplier registration. */
export const supplierCriteria = [
  {
    title: "What we source",
    body: "Products, equipment, technology, and specialized services against federal, state, and local work. Manufacturers, authorized distributors, subcontractors, freight providers, and specialty providers.",
  },
  {
    title: "What we ask for",
    body: "What you sell, where you deliver, and the brands you are authorized to represent. Government experience is useful, not required.",
  },
  {
    title: "How it works",
    body: "When something we are quoting matches what you supply, we come to you with the specification, the quantity, and the deadline.",
  },
] as const;

/**
 * What a manufacturer or distributor wants to know before spending a day on a
 * six-figure quote. Stated without inventing terms we have not agreed.
 */
export const howWeBuy = [
  {
    title: "We tell you what the quote is for",
    body: "Every request says whether it supports a bid we are submitting or an award already in hand, and when the decision is expected. You will not spend a day on a quote without knowing which one it is.",
  },
  {
    title: "Purchase orders come from Sourcework LLC",
    body: "We are the buyer of record. Sourcework issues the purchase order, takes delivery or directs it, and carries the payment obligation. You are not chasing an agency for it.",
  },
  {
    title: "Terms are agreed before the order",
    body: "Payment terms, delivery, freight, and acceptance are stated on the purchase order and agreed with you before it is issued. No terms are assumed from a quote.",
  },
  {
    title: "One named point of contact",
    body: "Quotes, revisions, and purchase orders come from one person at Sourcework, not a shared inbox that nobody owns.",
  },
] as const;
