# Astro SMB Website Template (Home Services / Contractors)

Clone-and-go static website template built with Astro.
Goal: ship a clean brochure site fast, then upsell edits/SEO pages/booking/CRM later.

## What this template includes (current)
- One-page site (Hero → Trust → Services → Process → Gallery → FAQ → Contact)
- Fixed header navigation (no scroll-disappearing)
- Lead form via Formspree (no backend required)
- YAML-driven content (edit data, not components)
- Feature toggles (turn sections on/off safely)
- Host-agnostic deployment (Vercel / Netlify / Cloudflare Pages)

## What it does NOT include (by design)
- No healthcare/HIPAA workflows
- No CRM, SMS, dashboards, automations (upsells)
- No blog/CMS (planned later if needed)
- No traffic/SEO guarantees (basic hygiene only)

---

## Quick Start (local)

```bash
npm install
npm run dev


Where to edit client content
Required

src/data/business.yml

business name, tagline, phones, service areas, CTAs, trust badges, hours

src/data/services.yml

list of services shown on the page

src/data/features.yml

feature toggles (sections on/off)

Optional

src/data/faq.yml

src/data/gallery.yml

src/data/testimonials.yml

public/images/

replace with client photos

Feature toggles

Toggles live in src/data/features.yml.

Rule: if a section is disabled, the UI should not link to it (no dead anchors).
Example: if Contact is off, the primary CTA falls back to click-to-call.

Common workflow per client

Clone from this template repo

Update business.yml, services.yml, and images

Confirm toggles in features.yml

Run locally and sanity check CTAs + form

Deploy + connect domain

Scripts

npm run dev — local dev

npm run build — production build

npm run preview — preview build locally