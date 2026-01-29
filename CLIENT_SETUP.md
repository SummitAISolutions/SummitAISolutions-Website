# Client Setup (5–15 minutes)

This repo is a clone-and-go Astro template. All client edits should happen in YAML + images.
Avoid editing components unless you're improving the template for everyone.

---

## 1) Edit Business Info (Required)

Open these files:

- `src/data/business.yml`
- `src/data/features.yml`

Update:
- Business name, tagline, phone(s), email
- Address / service area fields (if present)
- CTA button text
- Feature toggles (brochure vs SEO mode)

Tip: Keep "brochure mode" as the default for fast launch.

---

## 2) Update Copy + Offer (Required)

In `src/data/business.yml`, make sure these are correct:
- Services headline + short description
- Guarantees / response time (if you added them)
- Primary offer (e.g., "Free estimate")

Rule: don't write like a marketer. Write like a real local business.

---

## 3) Swap Images (Required)

Put client images in:
- `public/images/`

Update any references in YAML so images resolve from `/images/...`

Rule: Use real photos if at all possible. Stock photos reduce conversion.

---

## 4) Contact Form (Required)

This template uses a static form provider (e.g., Formspree).

Find the form component:
- `src/components/sections/Contact.astro`

Update the endpoint (Formspree URL or action) for the client.

---

## 5) Test Locally

From the project root:

```bash
npm install
npm run dev
