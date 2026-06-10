# Findings — Falcon Pool Services Website

## Requirements (from CTO)
- New website for Falcon Pool Services, a pool cleaning/services business.
- Confirmed facts ONLY: locations in McAllen, Edinburg, Mission (TX); serves all Rio Grande Valley cities; phone 956-677-5087. Nothing else is confirmed — no addresses, email, services, pricing.
- Deep inspiration from poolwerx.com: study ALL pages, services, contact, blog, copy, UI, and especially SEO/visibility tactics. Adapt the playbook — do not clone branding ("Healthy Pool People" tagline is off-limits).
- Locations page with a "find a location near you" style map like Poolwerx, but limited strictly to the Rio Grande Valley; only McAllen, Edinburg, Mission as locations (and even those are unconfirmed — keep editable, no invented street addresses).
- UI should have a playful pool gimmick/theme.

## Research Findings
*(Phase 1 — Mauricio's team — completed 2026-06-10. Full docs: `research/poolwerx-study.md`, `research/seo-playbook.md`, `research/site-blueprint.md`, `research/rgv-market-scan.md`.)*

### Competitive landscape (research/rgv-market-scan.md)
- **Poolwerx itself competes in Falcon's exact market**: Poolwerx RGV franchise (Edinburg 78539,
  est. 2025, 956-354-7747) serves Edinburg/McAllen/Mission/Weslaco. Its local page is weak —
  no reviews, no map, no street address, weekday 9–5 hours.
- 8 verified competitors; strongest: ASP of RGV (4.9 Google rating, no-contract pledge),
  Hamlin Pools, Aqua Clear Pools (since 1990), Iron Horse (25+ city landing pages = local-SEO threat).
- **Three market-wide gaps no competitor fills**: (1) zero Spanish content in a ~92%-Hispanic,
  ~81%-Spanish-at-home county; (2) no published package pricing (only Cantu shows "from $40");
  (3) no online booking, and nobody owns RGV topics (hard water scale, hurricane pool prep).
- TX reference pricing (market ref only, NOT Falcon's): weekly full service ~$150–300/mo,
  chemical-only ~$80–150/mo, green-to-clean ~$300–800.

### Poolwerx patterns adopted (research/poolwerx-study.md)
- One-service-one-page IA (~27 micro-service pages); Falcon launches with 8 + hub.
- Good/Better/Best plan tiers with comparison table; "chemicals included" as premium hook.
- City-page formula: city H1 + NAP + areas-served ZIP list + owner bio; Falcon beats it by
  adding reviews, map, real local photos, Spanish hooks.
- Named risk-reversal guarantee as a dedicated landing page (Falcon invents its own name/terms).
- CTA discipline: ~4 verbs sitewide; universal 3-step "what happens next" module with a
  response-time promise (Poolwerx: 24–48 hrs; Falcon can promise same-day callback TODO-CONFIRM).
- Blog categories map 1:1 to services with inline service links; "Weather Events" category →
  RGV hurricane-prep content play.

### SEO architecture decided (research/seo-playbook.md)
- Three-silo URLs: /services/{service}/, /locations/{city}/ (flat — no /texas/ layer), /blog/{category}/{slug}/.
- Title formula: front-loaded service keywords + geo + "| Falcon Pool Services"; H1 diverges
  from title (trust language vs keywords).
- JSON-LD per template: Organization (home), HomeAndConstructionBusiness per city page,
  Service, BreadcrumbList, FAQPage, Article. Note: Poolwerx's own JSON-LD was NOT observable
  (fetch strips scripts) — schema spec is best-practice-based, an area to out-execute them.
- GBP: structure depends on storefront vs service-area reality (TODO-CONFIRM before creating profiles).
- 14 RGV-localized blog topics + seasonal calendar (hurricane prep Aug–Oct is uncontested).

### Blueprint decisions (research/site-blueprint.md)
- Sitemap: home, /services/ + 8 service pages, /locations/ + 3 city pages, /blog/, /about/,
  /contact/, /privacy-policy/, plus **/guarantee/** ("The Falcon Clear-Water Guarantee" —
  original name; terms TODO-CONFIRM).
- Plan tier names: **GLIDE** (chem-only) / **SOAR** (full weekly, "most popular") / **APEX**
  (chemicals included + storm checkups); prices all TODO-CONFIRM.
- Tagline shortlist (all original): recommended "Valley clear, all year."
- CTA vocabulary locked: Request a Free Quote / Call 956-677-5087 / See Plans & Pricing / Learn More.
- Voice: playful on homepage/blog, literal/searchable on service & city pages; bilingual =
  EN at launch with "Se habla español" hooks (TODO-CONFIRM staffing), full /es/ as Phase 2.
- UI: water blues + RGV sunset-orange accent, falcon dive-arc motif (max 3 placements),
  wave dividers, mobile sticky call bar, real before/after green-to-clean photos as signature asset.
- No Poolwerx copy/branding reproduced anywhere (verified by grep; all matches are meta-references).

### Open items blocking build (consolidated in site-blueprint.md)
Final service list; rate card vs quote-only; guarantee terms; same-day-callback promise;
Spanish staffing; photo-report capability; NAP/hours/email; ownership story; domain; photo library.

## Technical Decisions
- Next.js App Router + Tailwind CSS, static-export friendly. Rationale: SEO-first marketing site, fast, cheap to host.
- Map without paid API keys (Leaflet/OSM or static map). Rationale: no credentials available.
- File-based content (MDX/JSON). Rationale: no CMS requirement; editable facts.
- Repo state at planning time: empty (only .git, no remote). Greenfield build on branch `main`.
- Auto-review: phases 1–5 auto-commit and chain; phase 6 stays in Review for CTO sign-off (no GitHub remote, so no PR mode).

## Placeholder Policy
Any fact not in the confirmed list (addresses, email, hours, pricing) must be a clearly marked placeholder (e.g., `TODO-CONFIRM`) in one easy-to-find data file (e.g., `data/business.ts`), never hardcoded across pages.
