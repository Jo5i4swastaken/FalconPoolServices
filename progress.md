# Progress Log — Falcon Pool Services Website

## 2026-06-10 — Planning (Manager)
- Analyzed CTO goal; wrote task_plan.md and findings.md.
- Created 6 phase tasks on the Obra board, sequential chain 1→6, auto-commit on phases 1–5, manual review on phase 6.
- Leads: Mauricio (Research), Esteban (Scaffold/Design System), Salvador (Core Pages), Héctor (Locations), Gonzalo (Blog/SEO), Tomás (QA).

## Phase Logs
(Each Team Leader appends here: what was done, what changed, anything the next phase must know.)

## 2026-06-10 — Phase 1: Research Poolwerx & Write Site Blueprint (Mauricio) — COMPLETE
- Verified poolwerx.com reachable/fetchable (no bot-blocking); no escalation needed.
- Ran 4-agent team in two waves: UX Researcher, SEO Specialist, Trend Researcher in parallel,
  then Content Creator synthesizing their outputs.
- Delivered:
  - `research/poolwerx-study.md` (330 lines) — page-by-page teardown, 19 URLs fetched, 15 ranked patterns
  - `research/seo-playbook.md` (656 lines) — URLs, title/meta templates, JSON-LD per template,
    internal-linking map, GBP plan, 14 blog topics, technical checklist, launch order
  - `research/site-blueprint.md` (715 lines) — full sitemap (17 pages incl. /guarantee/),
    draft copy for every page, brand voice, CTA system, playful pool-theme UI direction
  - `research/rgv-market-scan.md` (208 lines) — 8 verified competitors + RGV market context
- Verification passed: only confirmed facts (956-677-5087; McAllen/Edinburg/Mission; RGV-wide);
  165 TODO-CONFIRM markers in blueprint; grep confirmed zero Poolwerx copy/branding verbatim.
- Key findings integrated into findings.md (competitive gaps: Spanish content, transparent
  pricing, online booking; Poolwerx RGV franchise is a direct local competitor).
- **What the next phase (Esteban, scaffold) must know:**
  - Build to `research/seo-playbook.md` §2 URL architecture and §9 technical checklist
    (static export, CWV budget, sticky mobile call bar) and `research/site-blueprint.md` §4
    UI direction (palette, wave dividers, falcon motif, prefers-reduced-motion).
  - Centralize business facts + TODO-CONFIRM placeholders in one data file per the
    Placeholder Policy in findings.md.
  - "Open items blocking build" list at the end of site-blueprint.md needs CTO answers before
    launch copy is final (pricing display, guarantee terms, callback promise, Spanish staffing).
- Note: SEO Specialist agent hit a session limit after writing its file; content verified
  intact (one stray-character typo fixed in review).

## 2026-06-10 — Phase 2: Scaffold Site & Pool-Themed Design System (Esteban) — COMPLETE
- Scaffolded Next.js 15 (App Router) + Tailwind CSS v4, static export (`output: "export"`,
  `trailingSlash: true` per playbook §2). Build exports 20 HTML routes — the full blueprint
  sitemap (home, services hub + 8 service pages, guarantee, locations + 3 city pages, blog,
  about, contact, privacy-policy, 404).
- Central data files per Placeholder Policy: `data/business.ts` (facts + locked CTA labels +
  TODO-CONFIRM placeholders; `seHablaEspanol: false` gate), `data/services.ts`,
  `data/locations.ts` (city-center coords for the Phase 4 map — NOT addresses).
- Team: UI Designer agent (tokens, Nunito/Nunito Sans via next/font, Button/Container/Section,
  Header/Footer/MobileCallBar, icons) → Whimsy Injector agent (WaveDivider, Bubbles,
  DropletStep, DiveArc, FalconEmptyPool 404, `ripple` + `card-sheen` utilities). I (Esteban)
  did scaffold, data/SEO plumbing, and the Brand Guardian/verification pass.
- Verified: `npm run build` zero errors; all routes 200 over a local static server, unknown
  path → themed 404; 3 click-to-call tel links on every page (header/footer/mobile bar);
  grep confirms no business fact rendered outside `data/`; no "español" copy ships while
  unconfirmed; all motion behind a global prefers-reduced-motion kill switch.
- Fixed during review: doubled "| Falcon Pool Services" title suffix on subpages
  (layout title.template stacking on the helper's suffix → `pageMetadata` now emits an
  absolute title); hardcoded phone/city facts in page metadata moved to `data/` imports.
- Design deviations from blueprint §4.1 (accessibility, documented in globals.css): primary
  CTAs use charcoal-on-orange text (white fails WCAG AA at ~2.7:1); added derived shades
  `valley-deep` (AA link blue) and `navy-deep` (hover) — the 8 canonical tokens unchanged.
- **What Phase 3 (Salvador, core pages) needs to know:**
  - Read README.md "Design system" + "Rules for later phases" — tokens, component APIs,
    and the 4 locked CTA labels (`cta` in data/business.ts) are all documented there.
  - Replace `PagePlaceholder` usages with real content per blueprint §3; pages already
    export correct `pageMetadata()` — keep titles/descriptions per playbook §3 formulas.
  - Use `Section` variants (white/foam/sand/navy) + `WaveDivider` to alternate bands;
    `card-sheen` utility is ready for service cards; `DropletStep` for the 3-step module;
    illustrated falcon budget: 404 (used) + form success + blog empty state ONLY.
  - GA4 events for the call bar and the call-bar keyboard suppression are flagged TODO
    for Phase 5 in MobileCallBar.tsx.
  - Guarantee page terms, pricing, email/addresses remain TODO-CONFIRM — build copy with
    placeholders from data/business.ts, never invent facts.

## 2026-06-10 — Phase 3: Build Core Pages & Service Pages (Salvador) — COMPLETE
- Based work on Esteban's scaffold commit `fac1556` (worktree was created from the earlier
  research commit; fast-forwarded before building).
- Built with real blueprint copy (§3.1–3.12, §3.16–3.17): homepage, services hub,
  all 8 service pages, /guarantee/, /about/, /contact/, plus /thank-you/ (noindex,
  form-success target). 23 routes export; all 200 over a static server; unknown path → 404.
- Foundation I built first (stable APIs for the team): `data/serviceContent.ts` (full page
  copy per service, schema + conventions header), `data/plans.ts` (GLIDE/SOAR/APEX, NO
  price field on purpose), `business.guarantee` + `business.formEndpoint` in data/business.ts,
  12 new §4.6 icons, and `components/sections/` (SectionHeading, CtaBand, HowItWorks,
  FaqSection, ServiceCards, Plans teaser/comparison, GuaranteeBand, TrustRow, WhereWeWork).
- Team: Content Creator (7 service copy entries from blueprint §3.5–3.11) + Frontend
  Developer (homepage) + Frontend Developer (about/contact/thank-you/guarantee), run in
  parallel with disjoint file ownership; I did integration, polish, and verification.
- **Copy gating decisions (the conventions live atop data/serviceContent.ts):** the string
  "TODO-CONFIRM" never renders; unconfirmed facts are OMITTED with `// TODO-CONFIRM` code
  comments at the omission site. Specifically held back: all prices/fees/timelines (plans
  ship quote-only), photo service reports, "no contracts", equipment brand names,
  certifications, founder/team story, homepage testimonials (none real → section omitted),
  before/after photo features (no photo library → text bands), Spanish hooks (gated on
  `business.seHablaEspanol`, currently false — flipping it ships the contact-page line).
- Contact form: accessible client component; POSTs to `business.formEndpoint`
  (Formspree-style, `_next` → /thank-you/) when set; endpoint is null today, so submit
  shows an honest click-to-call fallback — no fake success.
- Verified: build + tsc clean; zero "TODO-CONFIRM"/lorem/Poolwerx strings in exported HTML;
  titles/metas/canonicals match blueprint §3 exact strings (about/contact use
  `titleAbsolute` — new option on `pageMetadata`); 4–9 click-to-call tel links per page
  (header, footer, mobile bar, heroes, CTAs); commercial page uses "Request a Commercial
  Quote"; every internal href resolves (23 unique, 0 broken).
- **What Phase 4 (Héctor, locations) needs to know:**
  - `WhereWeWork` (components/sections) renders the 3 city cards sitewide — city pages it
    links to are still placeholders. `data/locations.ts` blurbs now carry the §3.13 hooks.
  - Reuse the band pattern from `app/services/[service]/page.tsx` (Section + WaveDivider
    alternation) and the shared sections (FaqSection, HowItWorks, CtaBand, TrustRow).
  - City-page copy deck is blueprint §3.13–3.14; same TODO-CONFIRM conventions apply
    (no ZIP lists, no neighborhood coverage claims, no team blocks until confirmed).
- **What Phase 5 (Gonzalo, blog/SEO) needs to know:**
  - Homepage S10 blog teaser cards all point to /blog/ — swap real post slugs (TODO comment
    in app/page.tsx). Launch topics match playbook §8 topics 1/2/4.
  - FAQPage JSON-LD: feed from `data/serviceContent.ts` `faqs` (FaqSection renders visibly).
  - /thank-you/ is noindexed — exclude from sitemap.xml. GA4 events on MobileCallBar still
    TODO (Phase 2 note). `pageMetadata` now supports `titleAbsolute` for self-suffixed titles.
  - /privacy-policy/ is still a placeholder — it was not in Phase 3 scope (blueprint §3.18
    gates it on legal review); flag for Phase 6/CTO.
- **For CTO review (Phase 6):** /guarantee/ ships DRAFT terms (whole page gated on open
  item #3 — ownership/legal sign-off); plan tier scopes and the 8-service list remain
  industry-standard placeholders pending the real service list/rate card.

## 2026-06-10 — Phase 4: Build Locations Finder & Local SEO Pages (Héctor) — COMPLETE
- Based work on Salvador's Phase 3 checkpoint `6da8692` (worktree was created from the
  research commit; moved HEAD forward before building, same situation Phase 3 hit).
- Built per blueprint §3.13–3.14 + playbook §1.6–1.7/§5.2:
  - `/locations/` — finder hub: H1 "Pool Service Across the Rio Grande Valley", three rich
    city cards (blurb + phone + Learn More), the RGV-bounded map, "Also serving" band with
    the confirmed serviceAreaCities chips.
  - `components/locations/RgvMap.tsx` — Leaflet 1.9.4 + OpenStreetMap (NO API keys/paid
    services). Facade-loaded via IntersectionObserver (zero CLS, fixed height), maxBounds
    locked to the Valley (viscosity 1.0, zoom 9–14), scroll-wheel zoom off, brand divIcon
    pins (navy/aqua — orange stays CTA-only), popups with Learn More + click-to-call,
    `relative z-0 isolate` so Leaflet's z-1000 panes never cover the sticky z-40 header,
    prefers-reduced-motion disables map animations.
  - `/locations/{mcallen,edinburg,mission}/` — full §3.14 anatomy: breadcrumb, unique
    localized intro (~3 paragraphs each), service-location chip (phone-only NAP), curated
    per-city ServiceGrid, "Areas we serve near {City}" chips, 3-question city FAQ,
    sibling-city cross-links (WhereWeWork gained an `exclude` prop), city CtaBand.
  - `data/locationContent.ts` — gated city copy deck (conventions header extends the
    Phase 3 rules: no base-location claims, no rental/snowbird/add-on offerings, no
    neighborhood coverage promises, no ZIPs; every omission has a `// TODO-CONFIRM`).
  - `lib/jsonld.ts` — `localBusinessJsonLd()`: HomeAndConstructionBusiness per city,
    unique `@id`, `+1-956-677-5087`, locality-only PostalAddress (NO streetAddress/
    postalCode), areaServed = city + confirmed nearby towns, parentOrganization
    `{domain}/#organization`. geo/image/hours/priceRange/ratings all OMITTED (geo
    deliberately: we only hold city-center coords, not a business position).
- Team: Frontend Developer (RgvMap + leaflet dep) ∥ SEO Specialist (locationContent +
  jsonld), disjoint file ownership; I (Héctor) built both pages, integrated, verified.
- Verified: tsc + build clean (23 routes); zero TODO-CONFIRM/placeholder strings in out/;
  all 24 internal hrefs resolve; JSON-LD on all 3 city pages parses and contains no
  unconfirmed field (scripted assertion); headless-browser check (playwright-core +
  cached Chromium): map initializes with exactly 3 pins, OSM tiles + attribution load,
  McAllen popup opens with working /locations/mcallen/ link, zero page errors; full-page
  city screenshot reviewed; 14–18 tel: links per locations page.
- Nav/footer/homepage links to locations existed since Phase 2/3 — verified, not changed.
- **What Phase 5 (Gonzalo, blog/SEO) needs to know:**
  - The homepage Organization JSON-LD must use `@id` = `${business.domain}/#organization`
    — the three city LocalBusiness nodes already reference it via parentOrganization
    (comment in lib/jsonld.ts). Put new builders in lib/jsonld.ts alongside it.
  - City-page FAQPage schema: feed from `data/locationContent.ts` `faqs` (rendered
    visibly via FaqSection, same pattern as services).
  - BreadcrumbList JSON-LD: city pages render a visible breadcrumb (Home > Locations >
    City) awaiting the Phase 5 schema version; the locations index has none.
  - sitemap-locations.xml: /locations/ + 3 city pages, all trailing-slash.
  - Blog post "find a location" CTAs should link city pages directly (playbook §1.8).
- **For CTO review (Phase 6):** map pins sit on PUBLIC city-center coordinates (documented
  in data/locations.ts) — they assert "we serve this city", not an address; once real
  addresses/hours exist, fill data/business.ts + locationContent omission comments and
  extend lib/jsonld.ts (streetAddress, geo, hours). Rich Results validation here was
  structural (script-asserted; no Google API in CI) — run the live test at
  search.google.com/test/rich-results on the deployed URLs as a launch step.

## 2026-06-10 — Phase 5: Build Blog & Sitewide SEO Infrastructure (Gonzalo) — COMPLETE
- Based work on Héctor's Phase 4 checkpoint `63a037d` (worktree was created from the
  research commit; moved HEAD forward before building — same situation Phases 3/4 hit).
- Team: Content Creator (6 starter posts) ∥ Frontend Developer (blog UI) ∥ SEO Specialist
  (JSON-LD/sitemaps/robots/meta), disjoint file ownership; I (Gonzalo) defined the
  data/blog.ts schema contract up front, then integrated, verified, and committed.
  (Note: first Content Creator run died on an API socket error before writing; respawned
  clean — no escalation needed.)
- **Blog system** (file-based TS content, matching the serviceContent/locationContent
  pattern — no new deps):
  - `data/blog.ts` — taxonomy (maintenance / water-quality / seasonal / equipment / local
    per blueprint §3.15), BlogPost schema, team-byline author entity (TODO-CONFIRM a real
    named human author for E-E-A-T, playbook §5.6), lookup helpers.
  - `data/blogContent.ts` — 6 original posts (playbook §8 topics 1/2/3/4/5/13; ~900–1,100
    words each): hard water, hurricane prep (featured — in season), post-storm recovery,
    green-pool summer, McAllen cost guide, filter-cleaning cadence. Cost figures appear
    ONLY as published Texas market ranges explicitly framed "not our rate card"; zero
    invented Falcon facts; zero Poolwerx copy/branding (grep-verified in out/).
  - `/blog/` index per blueprint §3.15 (H1 "Valley Pool Know-How", featured slot,
    client-side category filter — no thin archive pages) + `/blog/{category}/{slug}/`
    template (breadcrumb, byline, inline-link renderer, FAQ band, related posts, CtaBand).
    Held back pending TODO-CONFIRM: posting-cadence claim, newsletter capture.
- **SEO infrastructure** (playbook §1.1/§1.2/§2/§5/§9):
  - robots.txt (disallow /thank-you/ only) + sitemap.xml INDEX → sitemap-pages.xml (15
    URLs) / sitemap-locations.xml (4) / sitemap-blog.xml (6, with lastmod). All from
    `lib/routes.ts` route inventory; /thank-you/ excluded (it stays noindexed).
  - lib/jsonld.ts builders + `components/seo/JsonLd.tsx`: Organization (home, @id
    `{domain}/#organization` — matches the Phase 4 parentOrganization refs), Service ×8,
    BlogPosting ×6, FAQPage on every page that visibly renders FaqSection (services,
    cities, posts), BreadcrumbList on every page below home. Unconfirmed fields OMITTED
    (logo, sameAs, author person, images) with inline TODO-CONFIRM comments.
  - lib/seo.ts: optional `article` param → og:type article + published/modified times on
    posts. Canonical + OG/Twitter confirmed present on every page.
- **Internal linking pass** (playbook §6): homepage S10 teasers now link the 3 real launch
  posts + "Browse all" link; every post carries 2 in-body service links + ≥1 location link
  (spread: McAllen ×2, Edinburg ×2, Mission ×3) + 3 related posts; city pages gained a
  "Pool care reading for {City}" band (§6 improvement b — Poolwerx doesn't do this) fed by
  the posts' `cities` tags. No orphan pages.
- **Verified** (scripted against out/): build clean, 34 routes; 0 broken internal links
  across all 28 HTML pages; all JSON-LD parses with 0 errors and no TODO strings; sitemap
  covers every indexable route (and nothing stale); canonicals self-referencing sitewide;
  thank-you noindexed + sitemap-excluded; no Poolwerx phrases in output.
- **Escalation boundaries hit:** none. Analytics/GSC need accounts — left as existing
  TODO notes (GA4 events on MobileCallBar, GSC submission at launch); nothing blocked.
  Domain remains the centralized placeholder `data/business.ts` `domain` (TODO-CONFIRM) —
  all absolute URLs (sitemaps, JSON-LD, canonicals) derive from it, one-line fix later.
- **What QA (Phase 6) should check:**
  - Run titles/meta against playbook §3 templates; spot-validate JSON-LD in the Rich
    Results Test format (Organization/home, LocalBusiness/city, Service+FAQPage/service,
    BlogPosting+FAQPage+BreadcrumbList/post). Structural validation here was scripted;
    live Rich Results runs need the deployed URL.
  - Blog index category filter (client component) — keyboard/aria-pressed behavior, and
    the index with JS disabled (cards are prerendered; filter is enhancement-only).
  - Readability/responsive pass on long post pages (max-w-3xl column) + PostCard reuse on
    city pages ("Pool care reading" band).
  - Confirm no invented facts slipped into post copy (especially the cost post's market
    ranges) and that "Beat the Heat"/Poolwerx phrasing stays absent after any copy edits.
  - sitemap lastmod only on blog posts (deliberate — don't fake dates elsewhere).

## 2026-06-10 — Phase 6: QA, Polish & Final Review (Tomás) — IN REVIEW (CTO sign-off)
- Production build passes (34 pages); all 27 HTML routes crawled at 2 viewports;
  **zero broken internal links** (wget spider + squirrelscan + scripted href checks).
- Full evidence: `qa-report.md` + `qa-evidence/` (60+ screenshots, visual-audit.md,
  a11y-audit.md, audit-data.json with per-route scripted checks).
- SEO playbook cross-check (§2 of qa-report.md): every checklist item passes or is a
  documented honest TODO-CONFIRM gap (titles >60 chars match the playbook's own templates;
  BlogPosting image / Organization logo await real assets).
- Phase 5's QA asks all covered: titles/metas verified against §3 templates; JSON-LD
  schema-validated (live Rich Results test still needs the deployed URL); blog filter uses
  real buttons with aria-pressed + aria-live and posts are prerendered (JS-off safe); cost
  post framing verified ("market figures … not anyone's price list", "not our rate card");
  zero Poolwerx phrasing in output.
- **Fixed this phase:** /privacy-policy/ was still a publicly visible Phase-3 placeholder →
  real policy copy (TODO-CONFIRM legal review); aria-controls="mobile-nav" pointed at a
  conditionally-rendered element → always-in-DOM + hidden; mobile call bar → `inert`;
  4 AA contrast failures fixed (Most-popular badge white-on-coral 3.26:1 → navy;
  text-charcoal/60 → /70 in Plans, contact, blog cards); favicon added (app/icon.svg);
  sitewide og:image/twitter:image added (app/opengraph-image.tsx, build-time brand card —
  CTO supplied the force-static fix); BlogPosting publisher inlined (was unresolvable @id);
  homepage meta description 161 → 158 chars.
- Post-fix verification: **axe-core WCAG 2.1 A/AA — zero violations** on all 8 templates at
  390px and 1440px; squirrelscan 52 → 63 (Accessibility 92→99, Core SEO 82→86; remaining
  deductions are localhost-HTTP artifacts — HTTPS/compression/caching come from hosting).
- Verified: tel:+19566775087 click-to-call on every exported page; zero invented facts in
  rendered HTML (no addresses/emails/hours — grep-asserted); Leaflet map loads tiles + 3
  pins with zero console errors (screenshot-stitching made it look stuck; it isn't).
- **Escalations for CTO (qa-report.md §6–7):** (1) placeholder domain falconpoolservices.com
  is a LIVE WordPress site today — confirm ownership/domain before launch (one-line change
  in data/business.ts); (2) privacy policy needs legal review; (3) contact form has no
  endpoint yet (honest click-to-call fallback active); (4) host must serve out/ over HTTPS
  with the exported 404.html (qa-report.md §7).
- Process notes: mid-phase the CTO merged the in-progress work to GitHub main (PR #1) for a
  client demo; the contrast/meta/privacy fixes landed after that merge on `website-dev` —
  **re-merge to update the demo**. Both QA subagents (Evidence Collector, Accessibility
  Auditor) died mid-run (session limit / stream idle) but left raw data; lead synthesized
  their reports and completed all verification inline.
- Task left in Review for CTO sign-off per phase contract.
