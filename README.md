# Fiduciary Capital website, option 3: investment platform

A public website built around a working goal planner. Next.js 16 (App Router), React 19, Tailwind CSS 4 and Motion.
Options 1 and 2 are separate designs on their own branches.

## Run

```bash
npm install
npm run dev          # http://localhost:3001
npm run typecheck
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in the SMTP details so enquiries are emailed. Without them the form
tells visitors to call or use WhatsApp. `npm run build:preview` makes a static copy in `out/`, where the form cannot send.

## Where to edit

| What | File |
| --- | --- |
| Phone, email, address, registrations, social links, client login | `lib/site.ts` |
| Products, services, achievements, testimonials, gallery, FAQs, blog | `lib/content.ts` |
| Goals, default amounts, inflation and return assumptions | `lib/goals.ts` |
| Calculator formulas | `lib/finance.ts` |
| Colours for both themes, type scale, motion | `app/globals.css` |
| Redirects from the previous website | `next.config.ts` |

## Before public launch

- Replace the sample testimonials in `lib/content.ts` with real, consented quotes and set `testimonialsAreSamples` to `false`.
  Until then each quote shows a "Sample" label and the testimonials page is hidden from search engines.
- Ask the client to confirm the FAQ answers, including how they are paid.
- Set the SMTP variables on the host and send a test enquiry.
