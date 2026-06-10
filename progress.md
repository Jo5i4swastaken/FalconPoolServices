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
