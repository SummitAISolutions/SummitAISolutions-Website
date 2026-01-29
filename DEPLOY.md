
---

## `site/DEPLOY.md` (new file, paste entire file)

```md
# Deployment Guide

This template is a static Astro site. It builds to the `dist/` folder.

---

## Option A (Recommended): Vercel

### 1) Import the repo
- Create a new project in Vercel
- Import the GitHub repo
- Framework should auto-detect as **Astro**

### 2) Build settings (defaults)
- Build Command: `npm run build`
- Output Directory: `dist`

### 3) Deploy
- Click Deploy
- Confirm the site loads correctly

### 4) Add a custom domain
In Vercel:
- Project → Settings → Domains
- Add the domain (e.g., `example.com` and `www.example.com`)

Vercel will show the exact DNS records you need.

### 5) DNS basics (common patterns)
These vary by registrar/DNS provider, but usually:

- `www` → CNAME to Vercel target (Vercel provides this)
- Apex / root domain (`example.com`) → A/ALIAS/ANAME depending on provider (Vercel provides this)

### 6) Final checks
- Mobile + desktop layout
- Nav links scroll correctly (no dead anchors)
- Primary CTA works (Contact on → scroll; Contact off → call)
- Form submission works (Formspree)
- Lighthouse quick check (optional)

---

## Option B: Netlify / Cloudflare Pages

### Build settings
- Build command: `npm run build`
- Publish directory: `dist`

Everything else is handled by the platform.

---

## Option C: Any static host (manual upload)

```bash
npm run build


## Notes about forms (Formspree)

This template uses a static form provider to avoid needing a backend.

Ensure the Formspree endpoint is configured correctly in the project

Submit a test lead after deployment

Ensure the Thank You message/page appears as expected