/**
 * SINGLE SOURCE OF TRUTH for Falcon Pool Services business facts.
 *
 * Placeholder Policy (findings.md): only the facts marked CONFIRMED below are
 * verified. Everything marked TODO-CONFIRM is a placeholder — edit HERE, never
 * hardcode business facts in pages or components.
 */

export const business = {
  // ---- CONFIRMED FACTS ----
  name: "Falcon Pool Services",
  phone: {
    display: "956-677-5087",
    href: "tel:+19566775087",
    e164: "+19566775087",
  },
  /** Cities with a Falcon service location. Unconfirmed whether physical
   *  stores or service hubs — treat as "service locations" (task_plan.md). */
  locationCities: ["McAllen", "Edinburg", "Mission"],
  serviceAreaLabel: "the Rio Grande Valley, Texas",

  // ---- UNCONFIRMED / PLACEHOLDERS ----
  /** TODO-CONFIRM: domain (playbook placeholder) */
  domain: "https://falconpoolservices.com",
  /** TODO-CONFIRM: no email confirmed; do not publish until confirmed */
  email: null as string | null,
  /** TODO-CONFIRM: no street addresses confirmed; never invent (task_plan.md) */
  addresses: null,
  /** TODO-CONFIRM: hours not confirmed */
  hours: null as string | null,
  /** Recommended tagline from blueprint §1.5 shortlist — TODO-CONFIRM with CTO */
  tagline: "Valley clear, all year.",
  /** TODO-CONFIRM: Spanish-speaking staff before any "se habla español" ships
   *  (blueprint §5 differentiator 1). Flip to true once confirmed. */
  seHablaEspanol: false,
  /** TODO-CONFIRM: same-day callback promise (blueprint §3.0). Fallback copy
   *  "within one business day" is ALSO unconfirmed. */
  callbackPromise: "calls you back the same business day",
  /** The named risk-reversal guarantee (blueprint §3.12). The NAME is final
   *  (original, no competitor echo). TODO-CONFIRM: terms, remedies, and the
   *  promise itself need ownership + legal sign-off before launch — every
   *  guarantee mention sitewide must source from this object. */
  guarantee: {
    name: "The Falcon Clear-Water Guarantee",
    promise:
      "If your water isn't clear and swim-ready, we make it right — on us.",
  },
  /** TODO-CONFIRM: static-friendly form service endpoint (e.g. Formspree
   *  https://formspree.io/f/{id}) — no backend exists for the static export.
   *  null = not configured; the contact form falls back to click-to-call
   *  instead of pretending to submit. */
  formEndpoint: null as string | null,
} as const;

/**
 * Sitewide CTA vocabulary — blueprint §3.0 locks these 4 labels.
 * Do not invent new button copy; use these exact strings.
 */
export const cta = {
  quote: "Request a Free Quote", // TODO-CONFIRM the "free" qualifier
  call: `Call ${business.phone.display}`,
  plans: "See Plans & Pricing",
  learnMore: "Learn More",
  /** Only permitted label deviation: mobile sticky bar, for space (§4.7) */
  quoteShort: "Get a Quote",
  /** Commercial-intent variant, /services/commercial-pool-service/ only */
  quoteCommercial: "Request a Commercial Quote",
} as const;

/** Service-area cities (task_plan.md) — used in footer + service-area copy. */
export const serviceAreaCities = [
  "McAllen",
  "Edinburg",
  "Mission",
  "Pharr",
  "Brownsville",
  "Harlingen",
  "Weslaco",
  "San Juan",
  "Alamo",
  "Donna",
  "Mercedes",
  "Edcouch",
  "La Joya",
  "Palmview",
] as const;
