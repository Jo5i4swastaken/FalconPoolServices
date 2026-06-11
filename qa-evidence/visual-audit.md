# Visual & Responsive Audit — Falcon Pool Services
**Date:** 2026-06-10 · **Build:** static export served locally · **Viewports:** 390×844 (mobile), 1440×900 (desktop)
**Method:** Playwright/Chromium full-page captures of all 27 routes at both viewports (58 captures), plus scripted checks per page: horizontal overflow, broken images, console errors, failed network requests, phone presence in header/footer. Screenshots in this directory, named `{route}-{viewport}.png`.

## Route-by-route results

| Route | Mobile | Desktop | Notes |
|---|---|---|---|
| / | OK | OK | hero, plans, trust row all render |
| /about/ | OK | OK | |
| /blog/ | OK | OK | featured card + filterable grid |
| /blog/equipment/how-often-clean-pool-filter-rgv/ | OK | OK | |
| /blog/local/pool-service-cost-mcallen/ | OK | OK | |
| /blog/maintenance/why-rgv-pools-turn-green-summer/ | OK | OK | |
| /blog/seasonal/hurricane-season-pool-prep-checklist/ | OK | OK | |
| /blog/seasonal/pool-care-after-hurricane-tropical-storm/ | OK | OK | |
| /blog/water-quality/rgv-hard-water-pool-guide/ | OK | OK | |
| /contact/ | OK | OK | form + 3 city cards (`contact-mobile.png`) |
| /guarantee/ | OK | OK | |
| /locations/ | OK | OK | map: see issue 2 below |
| /locations/edinburg/ | OK | OK | |
| /locations/mcallen/ | OK | OK | |
| /locations/mission/ | OK | OK | |
| /privacy-policy/ | OK | OK | re-captured after content fix (`privacy-policy-desktop.png`) |
| /services/ + all 8 service pages | OK | OK | |
| /thank-you/ | OK | OK | |
| 404 (site page) | OK | OK | `404-site-page.png` — themed "This page took a dive." |

## Scripted checks (all 58 captures)
- **Horizontal overflow at 390px:** none on any route.
- **Broken images / failed requests / console errors:** none on any route.
- **Phone 956-677-5087 in header AND footer:** present on every route.
- **Hamburger menu (390px):** opens; shows Services/Locations/Guarantee/Blog/About/Contact + both CTAs (`home-mobile-menu-open.png`).
- **Mobile sticky call bar:** appears after scroll; Call + Get a Quote, doesn't cover content (`home-mobile-scrolled-stickybar.png`).

## Issues found
1. **[resolved — not a bug] Leaflet map appears stuck on "Loading the Valley map…" in full-page screenshots** (`locations-desktop.png`). Cause: the map lazy-initializes via IntersectionObserver and full-page captures stitch without scrolling. Verified with a real scroll: 15 OSM tiles load, all 3 city pins render, facade dismisses, zero console errors. Proof: `locations-map-scrolled.png`.
2. **[hosting note] Custom 404 not served by the local python server** (`404-desktop.png` shows a raw error page). The exported `404.html` exists and is fully themed (`404-site-page.png`); the production host must be configured to serve `out/404.html` for unknown paths (Netlify/Vercel/GH Pages do this by default).
3. **[fixed] /privacy-policy/ was a Phase-3 placeholder** ("Placeholder page — real content ships in Phase 3" was publicly visible). Replaced with a standard small-business policy (TODO-CONFIRM legal review). Evidence: `privacy-policy-desktop.png` (after).
4. **[fixed] "Most popular" plan badge** was white-on-coral (3.26:1 contrast). Now navy (`plans-badge-fixed.png`).

No blocker or major visual issues remain.
