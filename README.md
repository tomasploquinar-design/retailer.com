# Retailer.com — marketing landing page

The homepage for Retailer.com, which builds store-operations agents for independent grocers. Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion. Interactive demos run on mock data in `/data`.

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks too)
npm run lint
npm start          # serve the production build
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. The framework preset is detected as Next.js.
3. Add your domain under **Settings → Domains**, then set `site.url` in `content/site.ts` to match (used for canonical, Open Graph and JSON-LD URLs).

## Where to edit things

| What | Where |
| --- | --- |
| Brand tokens: name, founder, price, year, domain | `content/site.ts` |
| All page copy, savings rates, six agents, FAQ, nav and footer links | `content/home.ts` |
| SKUs, suppliers and prices for the price-engineering demo | `data/supplier-prices.ts` |
| Colors, fonts, shadows (Tailwind theme tokens) | `app/globals.css` (`@theme`) |
| Page title, description, OG/Twitter tags | `app/layout.tsx` |
| OG share image | `app/opengraph-image.tsx` |
| Structured data (Organization, SoftwareApplication, FAQPage) | `components/JsonLd.tsx` |

### Component map

```
app/page.tsx                 assembles the sections below
components/
  Nav.tsx                    floating pill nav
  Hero.tsx                   typewriter headline + cycling agent stage
  SavingsEstimator.tsx       illustrative weekly savings across the six workflows
  Agents.tsx                 inventory counting, invoices, vendors, pricing, payables, cost analytics
  OperateDeepDive.tsx        price-engineering compare demo
  InvoiceCheck.tsx           sample invoice / credit match
  HowItWorks.tsx             3 steps
  Integrations.tsx           file and system types
  Founder.tsx                Tomas Ploquin
  PricingTeaser.tsx          monthly price
  Faq.tsx                    accordion (FAQ JSON-LD in JsonLd.tsx)
  FinalCta.tsx               store ops review CTA
  Footer.tsx
  demo/                      shared demo / ops-review modal
  ui/                        Logo, Section, Reveal, button styles
```

## Savings estimates

The homepage estimator is labeled as an illustrative estimate for a typical independent grocery store. It is not a customer result. Rates live in `content/home.ts` → `savings.rates`. Purchases are derived from weekly sales using the 27.9% gross margin in the 2026 NGA/FMS Independent Grocers Financial Study.

## Notes

- Demo and store-ops-review forms currently `console.log` the submission. Wire `components/demo/DemoModal.tsx` to a real endpoint before launch.
- `site.url` should be confirmed before production.
- This project uses Next.js 16 with Cache Components enabled; see `AGENTS.md` and `node_modules/next/dist/docs/` before upgrading or adding dynamic data.
