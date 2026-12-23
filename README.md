# Grocer — marketing landing page

The homepage for Grocer (`joingrocer.com`). Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion.

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
```

## Where to edit things

| What | Where |
| --- | --- |
| Brand tokens | `content/site.ts` |
| Homepage copy, savings rates | `content/home.ts` |
| Sample order, distributors and prices | `content/order.ts` |
| Colors, fonts, shadows | `app/globals.css` |
| Page title and description | `app/layout.tsx` |

## Review requests

The review form saves to the `review_requests` table in Postgres (`app/actions.ts`, `db/schema.sql`). It needs `DATABASE_URL`, both locally in `.env.local` and on Vercel.

```bash
npm run db:setup   # creates the table; safe to run again
```

The savings estimator shows illustrative estimates for a typical independent grocery store, not customer results.
