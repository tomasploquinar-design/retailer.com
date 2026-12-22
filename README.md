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
| Homepage copy, agents, savings rates | `content/home.ts` |
| Colors, fonts, shadows | `app/globals.css` |
| Page title and description | `app/layout.tsx` |

The savings estimator shows illustrative estimates for a typical independent grocery store, not customer results.
