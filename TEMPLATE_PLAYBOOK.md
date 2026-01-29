# Astro Client Site Template Playbook (Summit AI Solutions)

This is the repeatable process we used to build the **Day By Day Junk Removal** site from the base Astro template.
Goal: ship fast with minimal edits, keep the template reusable.

---

## Core Rule
**Client sites are data-first.**
- Prefer editing **YAML + images**.
- Only edit components when something is broken, ugly, or blocks conversion.

---

## Repo Workflow (Per Client)
1) Create a new repo from the template (“Use this template”).
2) Clone locally:
   - `git clone <repo>`
3) Install + run:
   - `npm install`
   - `npm run dev`

---

## Files You Edit Every Time (Client-Specific)

### 1) `src/data/business.yml`
Fill in:
- `name`, `tagline`
- `phones.primary` (display + e164)
- `email_public`
- `service_areas`
- `cta.primary_text`, `cta.secondary_text`
- `hours`
Optional:
- `address`, `map_embed_url`, `social`

**Contact form choice**
- If you’re not using Formspree yet: leave `forms.formspree_endpoint: ""`
- The UI should show Call/Email instead of an empty form.

---

### 2) `src/data/services.yml`
Replace all services with the client’s real list.
- Titles must match their business.
- Descriptions should be simple and credible.

---

### 3) `src/data/features.yml`
Turn sections on/off without touching page code.

For “brochure mode” (common default):
- `faq: false`
- `gallery: false`

---

## Files We Changed for V1 Polish (Template Improvements)

### Homepage composition
- `src/pages/index.astro`
  - Removed the “Trust” strip because it was redundant/ugly.

### Contact section behavior (no backend form)
- `src/components/sections/Contact.astro`
  - If no Formspree endpoint: show a tight CTA block (Call + Email).
  - Prevent right card from stretching tall.
  - Added typing for hours to remove TS warnings.

### Theme + spacing
- `src/styles/tokens.css`
  - Modern tokens (type scale, spacing, radius, shadows)
  - Added `--header-height`
  - Font set to Inter
- `src/styles/base.css`
  - Tightened `.section` padding (reduced whitespace)
  - Footer styling + centered credit link
  - NOTE: cards should use `background: var(--surface)` when page background is gray.
- `src/styles/components.css`
  - Hero overlay + background image support
  - `-webkit-backdrop-filter` for Safari
  - Brand (logo + gradient text)
  - Merged duplicate `.badge` styles

### Layout shell
- `src/layouts/Layout.astro`
  - Added Inter font link in `<head>`
  - Added favicon link
  - Added footer credit link
  - Brand logo + brand text markup

---

## Assets (What to Drop in `public/`)

### Required branding assets (recommended baseline)
- `public/images/hero.png` (or .jpg)
- `public/images/logo.svg` (can be mock)
- `public/favicon.svg`

**Favicons**
- Keep favicon at `public/favicon.svg`
- Layout should reference: `/favicon.svg`
- Avoid leaving old `favicon.ico` around unless you intentionally manage it.

---

## Build/Deploy Checklist (Before Vercel)
- Home renders, no dead nav links.
- Phone CTA works (`tel:`).
- Email link works (`mailto:`).
- FAQ/Work sections are hidden when disabled.
- No empty “form not configured” card (should show Call/Email CTA if form disabled).

---

## Git + Identity Hygiene (Avoid Deploy/Author Problems)
- Use one commit email long-term:
  - `samuel@summitaisolutions.ai`
- Set globally once:
  - `git config --global user.name "Samuel Wade"`
  - `git config --global user.email "samuel@summitaisolutions.ai"`

GitHub attributes commits by **author email**, not by SSH key. Wrong email can make commits show under an old account.

---

## Minimal Commit Flow
- `git status`
- `git add -A`
- `git commit -m "Client V1"`
- `git push`

---

## Vercel Deploy Flow
- Import the repo into Vercel.
- Ensure GitHub provider access is granted for the repo/org.
- Deploy.
- Confirm latest deployment matches latest commit SHA/message.

Sites staying “up” ≠ new commits deploying. Check Deployments history.

---

## Known V1 Template Fix (Important)
If page background is gray, update cards to stay white:

In `src/styles/base.css`, set:
- `.card { background: var(--surface); }`

This prevents gray cards on gray background.

---

## Default Brochure Mode (Recommended)
- Gallery: OFF
- FAQ: OFF
- Testimonials: OFF unless real reviews exist
- Contact: Call + Email (form later)
- Hero image + overlay
