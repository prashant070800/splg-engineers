# SPLG Engineers Website

Clean, responsive, multi-page static website for **SPLG Engineers**, built with **React + Vite + Tailwind CSS + React Router (`HashRouter`)** for full ownership and deployment to **https://splgengineers.com**.

All original logos, favicon, banners, gallery photos, blog thumbnails, and multi-photo service galleries have been downloaded and stored locally inside **`public/images/`** (zero hotlinking).

## Pages & Routes

Because `HashRouter` is used, every page works cleanly on **both** temporary GitHub Pages preview URLs and your custom domain (`https://splgengineers.com`) with zero 404 refresh issues:

| Route | Page |
|---|---|
| `#/` | Home (Hero slider, Expertise, About, Featured Services, Stats, Mission/Why Us/Quality Policy, Gallery, Reviews + Contact Form, Blogs, FAQ) |
| `#/about` | About Us (Overview, Stats, Mission, Quality Policy, Why Choose Us) |
| `#/services` (or `#/all-products`) | All 13 Marine Engineering Services / Products with category filters |
| `#/category/:slug` | Category pages (`automation-work`, `hydraulics-work`, `mechanical-work`, `fabrication-work`) |
| `#/product/:slug` | Individual service/product detail pages with full multi-photo gallery, zoom lightbox, and engineering scope |
| `#/gallery` | Featured Gallery + All 60+ Project & Service Photos with lightbox |
| `#/blogs` | Blog Listing (4 articles) |
| `#/blog/:slug` | Full Blog Article pages with recent posts sidebar |
| `#/reviews` | Client Reviews & review submission form |
| `#/locations` | Mumbai HQ + UAE, India, Singapore, Egypt, Oman service coverage & map |
| `#/contact` | Contact Form, Mr. Hemant Mall details, WhatsApp/Email links & Google Map |

## Project Structure

```text
├── public/
│   ├── images/          # All 83 locally stored original SPLG Engineers images
│   ├── favicon.png      # Official downloaded favicon
│   ├── robots.txt       # Points crawlers to splgengineers.com sitemap
│   └── sitemap.xml      # XML sitemap for https://splgengineers.com
├── src/
│   ├── components/      # Reusable UI (Header, Footer, Logo, PageBanner, ProductCard, ContactForm, QuoteModal, StatsBand, FloatingActions)
│   ├── pages/           # All 11 routed pages
│   ├── data/
│   │   └── siteData.js  # Centralized content, products, galleries, blogs, FAQs & contact info
│   ├── App.jsx          # HashRouter setup & routes
│   ├── index.css        # Tailwind styles & brand theme utilities
│   └── main.jsx         # React entry point
├── .env.example         # Placeholder template for contact form endpoint
├── .gitignore           # Excludes node_modules, dist, and .env files
├── index.html           # SEO meta tags, Open Graph tags, canonical URL & Teko/Poppins fonts
├── tailwind.config.js   # Brand color palette & fonts
└── vite.config.js       # Relative base ('./') for GitHub Pages + custom domain compatibility
```

## Run Locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content & Images

- **Text, services, contact info, blogs, FAQs:** Edit **`src/data/siteData.js`**.
- **Images:** Replace files inside **`public/images/`** (or update the matching paths in `src/data/siteData.js`).
- **Pre-launch check:** Confirm `gstValue` (`14162441654`), `certValue` (`ISO 9001-2020`), `sinceYear` (`2016`), and `socials` links in `src/data/siteData.js`.

## Contact Form Endpoint

No API keys or secrets are hardcoded. Copy `.env.example` to `.env` and set your Formspree / Web3Forms URL:

```env
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

When left empty, forms validate all fields cleanly and display a safe preview confirmation message.

## Deploy to GitHub Pages & Custom Domain (`https://splgengineers.com`)

1. Push this repository to GitHub (private repo supported on paid plans, or public for free Pages).
2. Add `.github/workflows/deploy.yml` running `npm ci` and `npm run build` with `VITE_CONTACT_FORM_ENDPOINT` passed from repository variables, deploying `dist/` with `actions/deploy-pages@v4`.
3. Under **Settings → Pages → Custom domain**, enter **`splgengineers.com`**, configure your DNS A records (`185.199.108.153`–`185.199.111.153`) and `www` CNAME (`<username>.github.io`), then tick **Enforce HTTPS**.

## License
© 2026 SPLG Engineers. All rights reserved.
