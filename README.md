# Peak Nova Construction — Website

Denver-headquartered commercial roofing contractor serving CO, WY, NE, KS, OK, NM, AZ, UT, NV, TX, ID & MT.

---

## Tech Stack
- Pure HTML/CSS/JS — no build step required
- Hosted on **Vercel** (free tier)
- DNS via **Cloudflare**
- No dependencies, no Node, no npm

---

## File Structure

```
peak-nova/
├── index.html                  ← Homepage
├── about.html                  ← About Us
├── gallery.html                ← Project Gallery
├── contact.html                ← Contact page
├── vercel.json                 ← Vercel routing config
│
├── css/
│   └── styles.css              ← ALL shared styles (edit once, applies everywhere)
│
├── js/
│   └── components.js           ← Shared nav + footer (edit once, applies everywhere)
│
├── services/
│   ├── roof-coating.html
│   ├── roof-repair.html
│   ├── roof-replacement.html
│   ├── roof-installation.html
│   ├── tpo-roofing.html
│   ├── metal-roofing.html
│   ├── flat-roofing.html
│   ├── epdm-roofing.html
│   └── modified-bitumen.html
│
├── blog/
│   ├── index.html              ← Blog listing page
│   ├── hiring-commercial-roofing-contractor.html
│   ├── flat-roof-problems.html
│   └── metal-roof-coating.html
│
└── images/                     ← Drop local images here when ready
```

---

## How to Update Nav or Footer

**Edit ONE file:** `js/components.js`

The nav and footer are injected into every page via JavaScript. Change the phone number, add a nav link, or update the footer copy in one place — it updates everywhere instantly.

---

## How to Add a New Page

1. Copy any existing page (e.g. `services/roof-coating.html`)
2. Update the `<title>`, `<meta description>`, and page hero content
3. Write your content inside the `<section>` tags
4. Make sure it has `<div id="nav-slot"></div>` at the top and `<div id="footer-slot"></div>` + `<script src="/js/components.js"></script>` at the bottom
5. Push to GitHub → Vercel auto-deploys

---

## Deploy to Vercel

### First time:
1. Push this repo to GitHub
2. Go to vercel.com → "Add New Project" → import the repo
3. No build settings needed — Vercel detects static HTML
4. Click Deploy

### Connect your domain (Cloudflare):
1. In Vercel: Project Settings → Domains → Add `peaknovaconstruction.com`
2. Vercel shows you two DNS records (CNAME + A record)
3. In Cloudflare DNS: add those records (set proxy to **DNS only / gray cloud** for Vercel)
4. Done — live in ~2 minutes

---

## Update Phone Number / Email

Open `js/components.js` and change line 7–8:
```js
const PHONE     = '(720) 355-0800';
const PHONE_RAW = '7203550800';
const EMAIL     = 'info@peaknovaconstruction.com';
```
Push → done everywhere on the site.

---

## Pages Still To Build
- [ ] `about.html`
- [ ] `gallery.html`
- [ ] `blog/index.html`
- [ ] `services/roof-repair.html`
- [ ] `services/roof-replacement.html`
- [ ] `services/roof-installation.html`
- [ ] `services/tpo-roofing.html`
- [ ] `services/metal-roofing.html`
- [ ] `services/flat-roofing.html`
- [ ] Blog post pages
