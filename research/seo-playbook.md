# Falcon Pool Services — SEO Playbook
### Based on a live teardown of poolwerx.com (fetched 2026-06-10)

**Confirmed Falcon facts (the only business facts used as fact in this document):**
- Business name: Falcon Pool Services
- Phone: 956-677-5087
- Locations: McAllen, Edinburg, Mission (TX)
- Service area: Rio Grande Valley, TX

Everything else is marked `TODO-CONFIRM`. The website domain itself is unconfirmed; this
document uses `https://www.falconpoolservices.com` as a placeholder — **TODO-CONFIRM domain**.

---

## 0. Research Methodology & Evidence Base

Pages actually fetched and analyzed (all claims below trace to these):

| Page | URL |
|---|---|
| robots.txt | https://poolwerx.com/robots.txt |
| Sitemap index | https://www.poolwerx.com/sitemap.xml |
| CMS page sitemap | https://www.poolwerx.com/sitemap-cms-page.xml |
| Homepage | https://www.poolwerx.com/ |
| Services index | https://www.poolwerx.com/services/ |
| Service page (plans) | https://www.poolwerx.com/services/residential/regular-service-gold-silver-bronze/ |
| Service page (repair) | https://www.poolwerx.com/services/residential/equipment-repair/ |
| Service page (commercial) | https://www.poolwerx.com/services/commercial/homeowners-association-pool-services/ |
| Locations index | https://www.poolwerx.com/locations/ and /locations/texas/ |
| Location page 1 | https://www.poolwerx.com/locations/texas/poolwerx-frisco/ |
| Location page 2 | https://www.poolwerx.com/locations/texas/poolwerx-prosper/ |
| Blog index | https://www.poolwerx.com/blog/ |
| Blog post 1 | https://www.poolwerx.com/blog/how-to/beat-the-heat-series-water-chemistry-101/ |
| Blog post 2 | https://www.poolwerx.com/blog/how-to/how-to-keep-your-pool-safe-year-round/ |
| Contact page | https://www.poolwerx.com/contact-us/ |

Live SERP spot-checks (Google, June 2026): `poolwerx frisco texas pool service`,
`site:poolwerx.com services residential`, `site:poolwerx.com blog how-to pool`.

**Honest limitation:** the fetch tool converts pages to markdown and strips `<script>` tags,
so Poolwerx's JSON-LD (if any) was **not directly observable** on any fetched page. Schema
recommendations in Section 5 are therefore based on local-SEO best practice plus visible
on-page signals (breadcrumbs, review blocks, FAQ section on the Frisco page) — not on
verbatim Poolwerx markup. Do not cite Poolwerx as a schema source.

---

## 1. Tactic Teardown: What Poolwerx Does → Why It Works → How Falcon Replicates It

### 1.1 Clean robots.txt with a single declared sitemap

**What Poolwerx does** — `poolwerx.com/robots.txt` allows everything except infrastructure
paths (`/storage/*`, `/forms/*`, `/job-config/*`, staging dirs like `/locations-stage/*`) and
declares one sitemap: `Sitemap: https://www.poolwerx.com/sitemap.xml`.

**Why it works** — Crawl budget is spent only on rankable pages; staging/duplicate location
templates are kept out of the index; the sitemap declaration guarantees discovery even
without Search Console.

**How Falcon replicates it:**
```
User-agent: *
Disallow: /wp-admin/        # TODO-CONFIRM CMS; adjust per platform
Disallow: /thank-you/       # post-form pages, noindex too
Allow: /wp-admin/admin-ajax.php

Sitemap: https://www.falconpoolservices.com/sitemap.xml
```
Never block CSS/JS. Keep form-handler and thank-you pages out via `noindex`, not just robots.

### 1.2 Sitemap index split by content type

**What Poolwerx does** — `/sitemap.xml` is an index pointing to `sitemap-products.xml`,
`sitemap-brands-categories.xml`, `sitemap-cms-page.xml`, `sitemap-legacy.xml`.

**Why it works** — Per-type sitemaps let you read index-coverage ratios per template in
Search Console ("are my location pages indexed?" answered in one click) and isolate problems.

**How Falcon replicates it** — Smaller site, same principle:
- `/sitemap.xml` (index) → `sitemap-pages.xml` (home, services, about, contact),
  `sitemap-locations.xml` (3 city pages + index), `sitemap-blog.xml` (posts).
- Auto-generate via CMS/plugin (TODO-CONFIRM platform). Submit the index URL in GSC.

### 1.3 Three-silo URL taxonomy: /services/, /locations/, /blog/

**What Poolwerx does** (from sitemap-cms-page.xml):
- Services: `/services/residential/equipment-repair/`, `/services/commercial/hospitality/`
- Locations: `/locations/texas/poolwerx-frisco/` (state → branded city slug)
- Blog: `/blog/how-to/…/`, `/blog/news/…/`, `/blog/lifestyle/…/` (category in path)
- All slugs are hyphenated descriptive phrases, no IDs, trailing slashes, lowercase.

**Why it works** — URL paths mirror topical silos, so internal links and breadcrumbs
reinforce topical authority per folder; Google can sitelink the folders; humans can read
intent from the slug in the SERP.

**How Falcon replicates it** — Full architecture in Section 2. Key adaptation: Falcon
operates in one metro region, so drop the `/texas/` state layer and the residential/
commercial split unless commercial services are confirmed (TODO-CONFIRM).

### 1.4 SERP-verified title formula: {Service keywords} in {Geo} | {Brand}

**What Poolwerx does** (live SERP titles, June 2026):
- Location: `Pool Service & Repair in Frisco, The Colony, North Texas | Poolwerx US`
- Location: `Pool Service, Cleaning, & Repair in Prosper & Celina | Poolwerx US`
- Service: `One‑Time Pool Cleaning Service for Clear and Safe Water | Poolwerx US`
- Service: `Professional Pool Equipment Repair and Maintenance Service | Poolwerx US`
- Blog: `Pool Maintenance Tips for Beginners - Poolwerx | Poolwerx US`

Note: location titles lead with **service keywords + 2–3 city names**, not the branch name.
The H1 differs from the title (`Your local pool & spa experts in Frisco`), letting the title
carry keywords while the H1 carries trust language.

**Why it works** — Front-loaded commercial keywords + multiple city modifiers capture
"pool service [city]" queries for several adjacent towns from one page; brand suffix builds
recognition; title/H1 divergence widens the keyword net without making the page read robotic.

**How Falcon replicates it** — Templates in Section 3, e.g.
`Pool Cleaning & Repair in McAllen, TX | Falcon Pool Services` with H1
`Your McAllen Pool Service Experts`.

### 1.5 One page per service, plus a master services index

**What Poolwerx does** — `/services/` lists ~27 residential services each with its own URL
and H2 (Green Pool Clean Up, Equipment Repair, Pool Heating, Leak Detection, Filter Clean,
Saltwater Conversion…), plus a separate commercial silo (HOA, hospitality, schools).

**Why it works** — Each service page targets its own keyword cluster ("green pool cleanup",
"pool leak detection") instead of one diluted "our services" page; the index page acts as a
hub passing equity to every spoke.

**How Falcon replicates it** — Launch with 6–10 service pages (Section 2). Only build pages
for services Falcon actually offers (TODO-CONFIRM service list). Each follows the Poolwerx
service-page anatomy observed on /equipment-repair/: H1 = service name, "What we do" H2,
3-step "how it works" H3 block, "Why choose us" H2, 3 related-service cards ("MORE
SERVICES"), persistent quote CTA + phone.

### 1.6 Location pages built as mini-homepages with unique local content

**What Poolwerx does** (Frisco + Prosper pages):
- H1: `Your local pool & spa experts in {City}`
- "Location Details" block: address, **unique local phone** ((972) 962-9119 Frisco vs
  (214) 656-2900 Prosper), per-location business hours
- "Meet The Owners" with named owner bios (Robbie & Frank in Frisco; Joshua DeLeon family
  story in Prosper)
- A **curated, per-location service list** linking to the global /services/ pages (Frisco
  shows 9 services, Prosper shows 6 — they differ)
- "Areas we service": explicit city list (Frisco lists 21 towns: Argyle, Lantana, Flower
  Mound, Lewisville, Coppell, Southlake…; Prosper lists Prosper 75078 and Celina 75009 with
  ZIP codes)
- 5× five-star named customer testimonials (Frisco), FAQ section (Frisco), cross-links to
  sibling locations (Roanoke, North Richland Hills, Flower Mound)
- Breadcrumb: Home > Locations > Poolwerx {City}

**Why it works** — This is the core of their local SEO. Unique NAP + unique phone + unique
owner story + differing service lists + explicit area lists make each page substantively
distinct (avoids doorway-page risk), match "pool service near me / in {town}" queries for
every listed suburb, and feed entity signals that corroborate the Google Business Profile.

**How Falcon replicates it** — Build `/locations/mcallen/`, `/locations/edinburg/`,
`/locations/mission/` with this exact anatomy. Critical: each page needs genuinely unique
content — TODO-CONFIRM per-city street addresses (or designate service-area-only), hours,
team members, photos, and reviews. List surrounding RGV towns per page (e.g. McAllen page
could serve Pharr, San Juan, Alamo — TODO-CONFIRM actual coverage). All three can share the
confirmed phone 956-677-5087 unless tracked numbers are introduced (if so, keep GBP/NAP
consistent — see Section 7).

### 1.7 Locations index as a finder hub

**What Poolwerx does** — `/locations/` has H1 "All Poolwerx Locations", a state/service
filter and search; state pages like `/locations/texas/` exist as crawlable intermediaries.

**Why it works** — One crawl path reaches every location page; the index ranks for
"poolwerx near me"-type brand queries.

**How Falcon replicates it** — With 3 cities, skip the JS finder (Poolwerx's dynamic locator
rendered almost no static content in our fetch — a weakness, not a strength). Build a simple
static `/locations/` page: H1 "Pool Service Across the Rio Grande Valley", a short intro,
three rich cards (city name, phone 956-677-5087, link), and an embedded service-area map
(TODO-CONFIRM map embed). Static HTML beats their JS locator for crawlability.

### 1.8 Categorized blog targeting informational intent, funneled to locations

**What Poolwerx does** — `/blog/` ("Expert Tips & Advice") with 8+ categories (Pool
Maintenance & Care, Water Quality & Health, Energy Efficiency, Money Saving Tips, Weather
Events, Pool Safety…). Posts are how-to/informational ("Water Chemistry 101", "How to Keep
Your Pool Safe Year-Round", "Spring Pool-Prep Tips"). Inside posts, body links point to
`/locations/` ("talk to your local Poolwerx" — 3 such links in the Water Chemistry post) and
every post ends with a find-a-location CTA plus related posts ("Pool Maintenance Tips for
Beginners", etc.). Categories live in the URL path (`/blog/how-to/…`).

**Why it works** — Informational posts capture top-of-funnel queries, build topical
authority that lifts the commercial pages, and the in-body links push equity and readers to
conversion pages. Seasonal posts ("Spring Pool-Prep", "Fall") recapture demand annually.

**How Falcon replicates it** — Section 8: 12+ RGV-localized topics. Every post must contain
≥2 contextual links to a Falcon service page and ≥1 to a location page, plus an end-of-post
CTA with phone 956-677-5087.

### 1.9 Breadcrumbs on every template

**What Poolwerx does** — Visible breadcrumbs sitewide: `Home > Services > Residential >
Equipment Repair`; `Home > Locations > Poolwerx Frisco`; `Home > Blog > How To > {Post}`.

**Why it works** — Reinforces silo structure, adds an internal link up the hierarchy on
every page, and (with BreadcrumbList schema) replaces the raw URL in Google snippets.

**How Falcon replicates it** — Same pattern + `BreadcrumbList` JSON-LD (Section 5).

### 1.10 Footer as a curated link hub

**What Poolwerx does** — Footer sections: About (About Us, Locations, News, Careers,
Franchise), Help & Support (Contact, Request Service, Find a Poolwerx, Expert Tips), and a
Services column linking 7 priority services (Green Pool Clean Up, One-Time Service,
Equipment Repair, Commercial…). Not all 27 services — a curated subset.

**Why it works** — Sitewide links concentrate equity on money pages without a spammy
every-page-links-to-everything footer.

**How Falcon replicates it** — Footer columns: Services (top 5–6 service pages), Locations
(McAllen, Edinburg, Mission), Company (About, Contact, Blog), plus NAP block with
956-677-5087 and "Serving the Rio Grande Valley, TX".

### 1.11 Conversion plumbing: phone + "Request a Service" everywhere

**What Poolwerx does** — Every fetched page shows a phone number and repeated "Request a
Service" / "Get Started Now" CTAs; service pages include a 3-step "what happens next"
(submit form → expert contacts you in 24–48h → booked). Contact page routes local inquiries
to location pages and corporate inquiries to head office.

**Why it works** — Engagement/conversion isn't a direct ranking factor, but clear next-step
UX raises conversion of the organic traffic SEO wins, and click-to-call links feed GBP call
tracking on mobile.

**How Falcon replicates it** — Sticky header `tel:+19566775087` click-to-call, "Request a
Quote" button on every page, a 3-step "how it works" block (response time TODO-CONFIRM —
don't promise 24–48h without confirmation), and a contact page listing all three cities.

### 1.12 Structured data (observability caveat)

**What Poolwerx does** — Not verifiable via our fetches (scripts stripped — see Section 0).
Visible proxies: breadcrumbs everywhere, named-review blocks and an FAQ section on the
Frisco page — all classic carriers of `BreadcrumbList`, `Review`, and `FAQPage` markup.

**Why it (schema) works** — JSON-LD makes entity facts machine-readable: LocalBusiness
schema corroborates GBP, BreadcrumbList improves snippets, FAQPage/Service types create
rich-result eligibility and AI-overview citability.

**How Falcon replicates it** — Full per-template JSON-LD spec in Section 5 — this is a place
Falcon can out-execute Poolwerx rather than copy it.

---

## 2. Falcon URL Architecture & Sitemap Plan

```
/                                   Homepage
/services/                          Services hub (index)
/services/pool-cleaning/            Weekly/recurring pool cleaning  TODO-CONFIRM offered
/services/one-time-pool-cleaning/   TODO-CONFIRM offered
/services/green-pool-cleanup/       TODO-CONFIRM offered
/services/pool-equipment-repair/    TODO-CONFIRM offered
/services/pool-pump-filter-service/ TODO-CONFIRM offered
/services/leak-detection/           TODO-CONFIRM offered
/services/pool-inspections/         TODO-CONFIRM offered
/services/commercial-pool-service/  TODO-CONFIRM offered (HOAs, apartments, hotels)
/locations/                         Locations index ("Pool Service Across the RGV")
/locations/mcallen/                 McAllen, TX
/locations/edinburg/                Edinburg, TX
/locations/mission/                 Mission, TX
/blog/                              Blog index
/blog/{category}/{post-slug}/       Categories: maintenance, water-quality,
                                    seasonal, equipment, local  (final taxonomy TODO-CONFIRM)
/about/                             About + team (E-E-A-T page)
/contact/                           Contact (all 3 cities + form + 956-677-5087)
/privacy-policy/                    Legal
```

Rules (mirroring Poolwerx conventions observed in their sitemap):
- Lowercase, hyphenated, descriptive slugs; no IDs, no dates in URLs; trailing slash; max
  depth 3 clicks from home.
- One canonical host (`https://www.` or apex — pick one, TODO-CONFIRM; 301 the other).
- Sitemap index at `/sitemap.xml` → `sitemap-pages.xml`, `sitemap-locations.xml`,
  `sitemap-blog.xml`. Exclude thank-you, search, and tag/archive pages.
- Do **not** create `/locations/texas/` — single-state business; flat is stronger.
- Future expansion (e.g. Pharr, Harlingen, Brownsville) slots in as `/locations/{city}/`
  with zero restructuring.

---

## 3. Title & Meta Templates Per Page Type

Modeled on Poolwerx's SERP-verified pattern (Section 1.4): front-loaded service keywords,
geo modifier, brand suffix. Titles ≤60 chars where possible; descriptions 150–160 chars
with phone or CTA.

| Page type | Title template | Example |
|---|---|---|
| Homepage | `Pool Cleaning & Repair in the Rio Grande Valley, TX \| Falcon Pool Services` | — |
| Services hub | `Pool Services in McAllen, Edinburg & Mission, TX \| Falcon Pool Services` | — |
| Service page | `{Service} in the Rio Grande Valley, TX \| Falcon Pool Services` | `Pool Equipment Repair in the Rio Grande Valley, TX \| Falcon Pool Services` |
| Location page | `Pool Cleaning & Repair in {City}, TX \| Falcon Pool Services` | `Pool Cleaning & Repair in McAllen, TX \| Falcon Pool Services` |
| Locations index | `Service Areas — McAllen, Edinburg & Mission, TX \| Falcon Pool Services` | — |
| Blog post | `{Post Title} \| Falcon Pool Services` | `How RGV Hard Water Affects Your Pool \| Falcon Pool Services` |
| Blog index | `Pool Care Tips for Rio Grande Valley Pool Owners \| Falcon Pool Services` | — |
| About | `About Falcon Pool Services \| RGV Pool Experts` | — |
| Contact | `Contact Falcon Pool Services \| 956-677-5087` | — |

Meta description templates:
- **Location:** `Professional pool cleaning, maintenance, and repair in {City}, TX and
  nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087 for a
  free quote.` (TODO-CONFIRM "free quote" offer)
- **Service:** `{Service benefit sentence}. Serving McAllen, Edinburg, Mission, and the
  Rio Grande Valley. Call 956-677-5087.`
- **Blog:** `{One-sentence answer to the query}. Local advice from Falcon Pool Services,
  the Rio Grande Valley's pool care team.` (superlatives TODO-CONFIRM/soften)

H1 rules (per Poolwerx's title/H1 divergence): location H1 = `Your {City} Pool Service
Experts`; service H1 = service name; exactly one H1 per page; H2s should cover the
sub-questions users ask (mine People Also Ask per keyword).

---

## 4. Page Template Anatomy (per type)

**Service page** (modeled on /services/residential/equipment-repair/):
1. H1 + 1-paragraph intro with primary keyword in first 100 words
2. H2 "What's included" (bulleted scope)
3. H2 "How it works" — 3 numbered steps ending in a quote CTA
4. H2 "Why choose Falcon Pool Services" (licensing/insurance/guarantees — all TODO-CONFIRM)
5. H2 FAQ (3–5 questions; feeds FAQPage schema)
6. H2 "Related services" — 3 cards to sibling services
7. H2 "Where we work" — links to all 3 location pages
8. Sticky CTA bar: 956-677-5087 + Request a Quote

**Location page** (modeled on Frisco/Prosper):
1. H1 `Your {City} Pool Service Experts` + unique 150–250 word intro about serving that city
2. Location Details block: NAP (street address TODO-CONFIRM or service-area statement),
   phone 956-677-5087, hours TODO-CONFIRM, embedded Google Map TODO-CONFIRM
3. H2 "Pool services in {City}" — curated service cards linking to /services/ pages
4. H2 "Meet the team" — local staff bio + photo (TODO-CONFIRM names)
5. H2 "Areas we serve near {City}" — neighboring towns/ZIPs (TODO-CONFIRM coverage)
6. H2 Reviews — 3–5 named local testimonials (TODO-CONFIRM; never fabricate)
7. H2 FAQ — city-specific questions
8. Cross-links to the other two location pages

---

## 5. JSON-LD Recommendations Per Page Type

Use JSON-LD in `<head>`, validated with Google's Rich Results Test. Only confirmed facts
appear as literals; everything else is a `TODO-CONFIRM` placeholder.

### 5.1 Sitewide Organization (homepage only)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.falconpoolservices.com/#organization",
  "name": "Falcon Pool Services",
  "url": "https://www.falconpoolservices.com/",
  "telephone": "+1-956-677-5087",
  "logo": "https://www.falconpoolservices.com/TODO-CONFIRM-logo.png",
  "areaServed": {
    "@type": "Place",
    "name": "Rio Grande Valley, TX"
  },
  "sameAs": [
    "TODO-CONFIRM-facebook-url",
    "TODO-CONFIRM-instagram-url",
    "TODO-CONFIRM-google-business-profile-urls"
  ]
}
```

### 5.2 Location pages — LocalBusiness (one per city, unique @id)

`HomeAndConstructionBusiness` is the closest accepted LocalBusiness subtype for pool
services. Example for McAllen (`/locations/mcallen/`):

```json
{
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://www.falconpoolservices.com/locations/mcallen/#localbusiness",
  "name": "Falcon Pool Services - McAllen",
  "url": "https://www.falconpoolservices.com/locations/mcallen/",
  "telephone": "+1-956-677-5087",
  "image": "TODO-CONFIRM-photo-url",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "TODO-CONFIRM",
    "addressLocality": "McAllen",
    "addressRegion": "TX",
    "postalCode": "TODO-CONFIRM",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "TODO-CONFIRM",
    "longitude": "TODO-CONFIRM"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["TODO-CONFIRM"],
      "opens": "TODO-CONFIRM",
      "closes": "TODO-CONFIRM"
    }
  ],
  "areaServed": [
    { "@type": "City", "name": "McAllen" },
    { "@type": "City", "name": "TODO-CONFIRM neighboring cities" }
  ],
  "parentOrganization": { "@id": "https://www.falconpoolservices.com/#organization" },
  "priceRange": "TODO-CONFIRM"
}
```
Duplicate for Edinburg and Mission with their own `@id`, address, geo, and areaServed.
If a city has no physical/customer-facing address, omit `streetAddress` and lean on
`areaServed` (and use a service-area GBP — Section 7). Add `aggregateRating`/`review` ONLY
when real first-party reviews are displayed on the page (TODO-CONFIRM).

### 5.3 Service pages — Service

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Pool Equipment Repair",
  "name": "Pool Equipment Repair",
  "url": "https://www.falconpoolservices.com/services/pool-equipment-repair/",
  "provider": { "@id": "https://www.falconpoolservices.com/#organization" },
  "areaServed": { "@type": "Place", "name": "Rio Grande Valley, TX" },
  "description": "TODO-CONFIRM one-sentence service description"
}
```

### 5.4 All pages below the homepage — BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",
      "item": "https://www.falconpoolservices.com/" },
    { "@type": "ListItem", "position": 2, "name": "Locations",
      "item": "https://www.falconpoolservices.com/locations/" },
    { "@type": "ListItem", "position": 3, "name": "McAllen" }
  ]
}
```

### 5.5 FAQ blocks — FAQPage

Apply only where the Q&A is visibly rendered on the page:
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you offer weekly pool cleaning in McAllen?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TODO-CONFIRM answer copy referencing 956-677-5087."
      }
    }
  ]
}
```

### 5.6 Blog posts — Article

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "{Post title}",
  "datePublished": "{ISO date}",
  "dateModified": "{ISO date}",
  "author": { "@type": "Person", "name": "TODO-CONFIRM author",
              "url": "https://www.falconpoolservices.com/about/" },
  "publisher": { "@id": "https://www.falconpoolservices.com/#organization" },
  "image": "TODO-CONFIRM featured image URL"
}
```
Note Poolwerx attributes posts to a generic "Poolwerx USA" author — Falcon should beat this
with a real named human author + bio for E-E-A-T (TODO-CONFIRM who).

---

## 6. Internal Linking Map (hub-and-spoke)

```
                     ┌────────────► /services/ (hub)
                     │                  │ links to every service page
   Homepage ─────────┼────────────► /locations/ (hub)
   (links to top     │                  │ links to all 3 city pages
   services, all 3   │
   cities, 3 recent  └────────────► /blog/ (hub)
   posts — mirrors                      │ category links + recent posts
   Poolwerx home)
```

Required links per template (all observed on Poolwerx unless noted):

| From | Must link to | Poolwerx evidence |
|---|---|---|
| Homepage | services hub, top services, locations index, latest posts | Home H2s: "range of services", "Find your nearest location", "Latest Tips & Advice" |
| Service page | 3 related services, all 3 location pages, services hub (breadcrumb) | "MORE POOLWERX SERVICES" cards on /equipment-repair/ |
| Location page | curated service pages, sibling locations, contact | Frisco links 9 services + Roanoke/Flower Mound siblings |
| Blog post | ≥2 service pages, ≥1 location page, 3–4 related posts | Water Chemistry 101 links /locations/ 3×; related posts on safety article |
| Footer (sitewide) | top 5–6 services, 3 cities, contact, blog | Poolwerx footer service/about/help columns |
| Breadcrumbs (all) | parent hub + home | All fetched pages |

Improvements over Poolwerx: (a) blog posts should link to specific **service** pages, not
just the locations finder; (b) location pages should link to **city-relevant blog posts**
("Pool care in McAllen's hard water") — Poolwerx doesn't do this. No orphan pages: every
published URL must receive ≥2 internal links.

---

## 7. Local SEO Checklist (incl. Google Business Profile for 3 locations)

**Google Business Profile (×3: McAllen, Edinburg, Mission)**
- [ ] TODO-CONFIRM: physical storefronts vs home-based. Storefront → full-address GBP;
      home-based crews → Service Area Business (hide address, set service areas).
- [ ] One GBP per location, each named exactly "Falcon Pool Services" (no city keyword
      stuffing — guideline violation). Distinct GBPs require distinct locations/staff —
      if there's only one real office, run ONE GBP with RGV-wide service areas and let the
      three city pages do the organic work. TODO-CONFIRM operational reality before
      creating profiles.
- [ ] Primary category: "Pool cleaning service"; secondary: "Pool repair service",
      TODO-CONFIRM others matching actual offerings.
- [ ] Phone: 956-677-5087 on each (or tracked numbers set as primary with 956-677-5087 as
      additional — keep website NAP matching whatever GBP shows).
- [ ] Website field: point each GBP to its matching city page (`/locations/mcallen/` etc.),
      not the homepage — strengthens page-profile entity link.
- [ ] Photos (10+ real job photos per profile), services list, Q&A seeded, weekly posts.
- [ ] Review velocity plan: post-job SMS/email review ask (TODO-CONFIRM tooling); respond
      to 100% of reviews.

**Citations & NAP**
- [ ] Identical NAP on site footer, location pages, GBP, and top citations: Yelp, BBB,
      Angi, Nextdoor, Apple Maps, Bing Places, Facebook (Poolwerx Frisco's Yelp presence
      appeared in our SERP check — citations matter in this vertical).
- [ ] Local/regional citations: RGV chambers of commerce (McAllen, Edinburg, Mission
      chambers — TODO-CONFIRM memberships), RGV business directories.
- [ ] Embed Google Map of each location/service area on its city page.

**On-site local signals**
- [ ] LocalBusiness JSON-LD per city page (Section 5.2).
- [ ] City names in titles, H1s, intro copy, image alt text (`pool cleaning technician in
      Edinburg TX` — only with real local photos).
- [ ] "Areas we serve" lists with neighboring towns/ZIPs per city page (Poolwerx Prosper
      lists ZIPs 75078/75009 — copy the ZIP tactic, TODO-CONFIRM Falcon's ZIP coverage).
- [ ] Localized testimonials with reviewer city (with permission; never fabricated).
- [ ] Spanish-language consideration for the RGV market: TODO-CONFIRM whether to build
      `/es/` pages; if yes, hreflang en/es applies (see Section 9).

---

## 8. Blog Editorial Strategy

Mirror Poolwerx's category model (maintenance / water quality / safety / seasonal /
money-saving) but localize every topic to the RGV. Cadence: 2 posts/month minimum
(TODO-CONFIRM resourcing). Every post: named author, 1,000+ words where competitive,
FAQ block, 2+ service-page links, 1+ location link, phone CTA.

| # | Topic (working title) | Target keyword(s) | Intent | Linked service |
|---|---|---|---|---|
| 1 | How Hard Water in the Rio Grande Valley Affects Your Pool (and What to Do) | hard water pool problems texas, calcium buildup pool | Informational | Water chemistry / cleaning |
| 2 | Hurricane Season Pool Prep Checklist for RGV Homeowners | hurricane pool preparation, prepare pool for storm texas | Informational/seasonal | Equipment repair |
| 3 | What to Do With Your Pool After a Hurricane or Tropical Storm | pool after hurricane, drain pool after storm | Informational/seasonal | Green pool cleanup |
| 4 | Why RGV Pools Turn Green Fast in Summer Heat — and How to Fix It | green pool fix, why is my pool green | Informational → transactional | Green pool cleanup |
| 5 | How Much Does Weekly Pool Service Cost in McAllen, TX? | pool service cost mcallen, pool cleaning prices | Commercial investigation | Pool cleaning + McAllen page |
| 6 | Year-Round Swim Season: Monthly Pool Care Calendar for South Texas | texas pool maintenance schedule | Informational | Pool cleaning |
| 7 | Pool Pump Running Up Your AEP/Magic Valley Bill? Energy-Saving Tips | pool pump electricity cost, variable speed pool pump savings | Informational | Equipment repair (TODO-CONFIRM utility names usage) |
| 8 | Salt System vs. Chlorine in the Valley's Climate: What Lasts Longer? | saltwater vs chlorine pool texas | Commercial investigation | Saltwater conversion TODO-CONFIRM offered |
| 9 | Buying a Home With a Pool in Hidalgo County? Get a Pool Inspection First | pool inspection before buying house | Transactional | Pool inspections TODO-CONFIRM offered |
| 10 | Mustard Algae vs. Dirt: Identifying What's on Your Pool Floor | mustard algae pool, yellow algae | Informational | Cleaning |
| 11 | Do You Really Need to Winterize a Pool in the Rio Grande Valley? | winterize pool south texas | Informational/seasonal | Maintenance plan |
| 12 | Cloudy Pool Water After a Dust Storm or Cold Front: RGV Troubleshooting | cloudy pool water fix | Informational | One-time cleaning |
| 13 | How Often Should Your Pool Filter Be Cleaned in Year-Round Swim Climates? | how often clean pool filter | Informational | Filter service |
| 14 | Pool Safety for Families: Fencing, Alarms & Swim Lessons in the RGV | pool safety texas, pool fence requirements texas | Informational | Inspections (legal claims TODO-CONFIRM) |

Seasonal calendar (Poolwerx pattern: "Spring Pool-Prep", "Fall", "Beat the Heat" series):
- **Mar–May:** swim-season ramp-up, cost guides (peak research season)
- **Jun–Aug:** heat/algae/water-chemistry ("Beat the Heat"-style series, renamed —
  never reuse Poolwerx series branding)
- **Aug–Oct:** hurricane prep/recovery (RGV-specific advantage Poolwerx can't match locally)
- **Nov–Feb:** year-round-swimming, energy savings, equipment maintenance

---

## 9. Technical SEO Checklist

**Indexing & crawl**
- [ ] One canonical host + protocol; 301 all variants; self-referencing canonicals on
      every page
- [ ] robots.txt per Section 1.1; sitemap index per Section 2; submit to GSC + Bing
- [ ] `noindex` on: thank-you pages, internal search results, tag archives, paginated
      thin archives
- [ ] Custom 404; zero redirect chains; trailing-slash consistency enforced at server level

**Core Web Vitals (targets: LCP < 2.5s, INP < 200ms, CLS < 0.1, mobile field data)**
- [ ] Hero images: AVIF/WebP, explicit width/height, `fetchpriority="high"` on LCP image
- [ ] Lazy-load below-the-fold images; defer non-critical JS; minimal third-party scripts
- [ ] Reserve space for embeds/maps to prevent CLS; load Google Map facade-first
      (static image → interactive on click)
- [ ] Font: system stack or 1–2 self-hosted WOFF2 with `font-display: swap`

**Mobile**
- [ ] Responsive, viewport meta, ≥44px touch targets, click-to-call
      `<a href="tel:+19566775087">` in sticky header
- [ ] Test forms on mobile — most pool-service queries are mobile "near me" searches

**Hreflang**
- [ ] N/A at launch (single-language, single-region site). Becomes relevant ONLY if
      Spanish pages ship (then: `en` / `es` hreflang pairs + x-default; TODO-CONFIRM).
      No country variants needed — do not copy Poolwerx's US/AU/NZ geo-redirect prompts,
      which added crawl noise in our fetches.

**Media & accessibility**
- [ ] Descriptive alt text on all images (include city only when the image is genuinely
      local); compress to <150KB; descriptive filenames (`pool-cleaning-mcallen-tx.jpg`)
- [ ] Real job photos over stock wherever possible (E-E-A-T + uniqueness)

**Structured data & validation**
- [ ] All JSON-LD from Section 5 deployed; validate every template in Rich Results Test;
      monitor GSC Enhancements reports
- [ ] Open Graph + Twitter Card tags on all templates

**Measurement**
- [ ] GSC (domain property) + GA4 with call-click and form-submit conversion events
- [ ] Rank tracking for: `pool service {mcallen|edinburg|mission}`, `pool cleaning {city}`,
      `pool repair {city}`, `pool service near me` (grid/local tracking), plus blog terms
- [ ] Baseline + monthly report: non-branded clicks, local-pack positions, calls from GBP

---

## 10. Launch Priority Order

1. Technical foundation (canonical host, robots, sitemaps, CWV budget) — week 1
2. Homepage + 3 location pages + contact (with full JSON-LD) — weeks 1–2
3. GBP setup/claiming for the 3 cities (pending Section 7 TODO-CONFIRMs) — week 2
4. 6–8 service pages + services hub — weeks 2–4
5. Citations (top 10) + review-generation process — weeks 3–4
6. Blog: first 4 posts (topics 1, 2, 4, 5 above) — month 2
7. Ongoing: 2 posts/month, GBP posts weekly, quarterly content refresh of city pages

Realistic expectation: local-pack and "{service} {city}" movement in 2–4 months with GBP +
reviews; competitive non-branded blog rankings compound over 6–12 months.
