# Task Plan — Falcon Pool Services Website

## Goal
Ship a production-quality marketing website for Falcon Pool Services (pool cleaning/services, Rio Grande Valley, TX), modeled on the structure, copy strategy, and SEO playbook of poolwerx.com — adapted, not cloned — with a playful pool-themed UI.

## Business Facts (source of truth)
- Business name: Falcon Pool Services
- Phone: 956-677-5087 (must appear prominently sitewide: header, footer, CTAs)
- Locations: McAllen, Edinburg, Mission (TX). UNCONFIRMED whether these are physical stores or service hubs — treat as "service locations".
- Service area: all cities in the Rio Grande Valley, Texas (McAllen, Edinburg, Mission, Pharr, Brownsville, Harlingen, Weslaco, San Juan, Alamo, Donna, Mercedes, Edcouch, La Joya, Palmview, etc.)
- No other confirmed info: no email, no address, no service list, no pricing. Use plausible industry-standard services (study Poolwerx) and placeholder contact details clearly marked TODO where needed.

## Inspiration Site
poolwerx.com ("Poolwerx", tagline "Healthy Pool People"). Study deeply: page inventory, service taxonomy, locations/"near you" finder, blog strategy, copywriting, UI patterns, and every SEO implementation (meta, schema.org, sitemaps, internal linking, local SEO landing pages). Adapt the playbook; do NOT copy branding, tagline, or copy verbatim.

## Phases (1:1 with Kanban tasks)

### Phase 1 — Research Poolwerx & Write Site Blueprint (Lead: Mauricio)
- [x] Crawl/study poolwerx.com: all main pages, service pages, locations finder, blog, contact
- [x] Document SEO tactics: title/meta patterns, schema.org types, sitemap structure, internal linking, local landing pages, blog topics/cadence
- [x] Produce `research/poolwerx-study.md` (findings) and `research/seo-playbook.md`
- [x] Produce `research/site-blueprint.md`: full sitemap for Falcon Pool Services, page-by-page content outline, copy deck (headlines, CTAs, service descriptions), brand voice notes
- [x] Update findings.md with decisions
- [x] Bonus deliverable: `research/rgv-market-scan.md` (8 verified local competitors + RGV market context)

### Phase 2 — Scaffold Site & Pool-Themed Design System (Lead: Esteban)
- [ ] Next.js (App Router) + Tailwind CSS project scaffold, static-export friendly
- [ ] Design tokens: pool palette (aqua/deep blue/sun accents), typography, spacing
- [ ] Playful pool gimmick elements: wave dividers, bubble accents, water-ripple hover states (tasteful, not noisy)
- [ ] Shared components: header w/ phone CTA, footer w/ NAP + service areas, button/CTA, section primitives
- [ ] Base layout + metadata plumbing

### Phase 3 — Build Core Pages & Service Pages (Lead: Salvador)
- [ ] Homepage (hero, services overview, service-area teaser, trust signals, blog teaser, CTA)
- [ ] Services hub page + individual service pages per blueprint (e.g., pool cleaning, maintenance, repairs, green-to-clean, equipment)
- [ ] About page
- [ ] Contact page: phone 956-677-5087, contact form (static-friendly), service-area info

### Phase 4 — Build Locations Finder & Local SEO Pages (Lead: Héctor)
- [ ] Locations page with map of the Rio Grande Valley ONLY (McAllen, Edinburg, Mission pins) — Poolwerx-style "near you" finder, scoped to RGV
- [ ] Location landing pages: /locations/mcallen, /locations/edinburg, /locations/mission (+ service-area city coverage)
- [ ] LocalBusiness schema.org per location
- [ ] Clearly structured so unconfirmed location details are easy to edit later

### Phase 5 — Build Blog & Sitewide SEO Infrastructure (Lead: Gonzalo)
- [ ] Blog system (MDX or similar) + 4–6 starter posts per SEO playbook (RGV/seasonal/pool-care topics)
- [ ] sitemap.xml, robots.txt, canonical URLs, OpenGraph/Twitter meta
- [ ] Sitewide structured data (Organization, LocalBusiness, BlogPosting, BreadcrumbList, FAQ where fitting)
- [ ] Internal linking pass per playbook

### Phase 6 — QA, Polish & Final Review (Lead: Tomás)
- [ ] Full build passes; all routes render; no broken links
- [ ] Responsive check (mobile-first), accessibility pass, Lighthouse/perf pass
- [ ] Schema validation, meta audit against `research/seo-playbook.md`
- [ ] Final visual polish; left in Review column for CTO sign-off

## Dependency Chain
Phase 1 → 2 → 3 → 4 → 5 → 6 (sequential; each builds on the previous, auto-commit chaining on phases 1–5, manual CTO review on phase 6)

## Key Questions (answer before/while building)
- Are McAllen/Edinburg/Mission physical stores or just service hubs? → Build as editable "service locations"; do not invent street addresses.
- Exact service list? → Derive from Poolwerx study + standard residential pool service offerings.

## Technical Decisions
- Stack: Next.js (App Router) + Tailwind CSS, static-export friendly — best fit for SEO-heavy marketing site, easy hosting.
- Map: lightweight embedded map (Leaflet + OpenStreetMap or static map) — no paid API keys required.
- Content: file-based (MDX/JSON) so the business can edit without a CMS.
