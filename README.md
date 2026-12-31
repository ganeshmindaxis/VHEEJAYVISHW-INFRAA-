# VHEEJAYVISHW INFRAA PVT LTD — Corporate Website

Corporate web application for **VHEEJAYVISHW INFRAA PVT LTD** (`vheejayvishw.com`), built with **React 19, TypeScript, Vite, Tailwind CSS v4, GSAP (ScrollTrigger), Lenis smooth scrolling, and React Router**.

## Pages Included

- **Home (`/`)** — Full-bleed hero, company overview, core capabilities, featured placeholder projects, why choose us, quality & commitment, CTA band, and footer.
- **About the Company (`/about`)** — Company overview, Vision & Mission, structured Journey timeline (placeholder milestones), Core Values, and approach to quality & customer commitment.
- **Our Services (`/services`)** — Detailed sections for the company's verified business activities:
  - PPGI & Galvalume Roofing Sheets
  - Curved & Crimped Roofing Systems
  - Insulated PUF & Sandwich Panels
  - Cold-Formed C & Z Purlins
  - Industrial Ventilators & Metal Louvers
  - Precision Roll Forming, Flashings & Fasteners
- **Projects / Our Work (`/projects`)** — Filterable showcase with category tabs (`All`, `Industrial Roofing`, `Insulated Envelopes`, `Structural Framing`, `Curved Systems`) and dedicated detail pages (`/projects/:slug`).
- **Why Choose Us (`/why-choose-us`)** — Core strengths and four-stage execution workflow.
- **Contact Us (`/contact`)** — Corporate details, Google Maps embed, social channels, and validated enquiry form (Name, Email, Phone, Subject, Message) with confirmation feedback.

## Updating Placeholders Before Launch

All editable company data and placeholder records are centralized in three files:

1. [`src/data/company.ts`](./src/data/company.ts) — Confirm exact registered Pvt. Ltd. office address, CIN, GSTIN, business hours, corporate `@vheejayvishw.com` emails, social URLs, milestone timeline, and verified metrics.
2. [`src/data/projects.ts`](./src/data/projects.ts) — Replace placeholder case studies with approved client names, completed project locations, specifications, and site photography.
3. [`src/data/services.ts`](./src/data/services.ts) — Adjust technical specifications or add additional verified services as needed.
4. [`src/pages/ContactPage.tsx`](./src/pages/ContactPage.tsx) — Connect the `handleSubmit` function to your production backend API, SMTP relay, or CRM webhook.

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## SEO Assets

- Dynamic per-route `<title>`, meta description, canonical URL, Open Graph, and Twitter Card tags via [`src/components/SeoHead.tsx`](./src/components/SeoHead.tsx).
- `Organization` JSON-LD structured data in [`index.html`](./index.html).
- Static [`public/sitemap.xml`](./public/sitemap.xml) and [`public/robots.txt`](./public/robots.txt).
- All architectural images converted to optimized **WebP** inside `public/images/`.
