# Fiduciary Capital website

Modern, animated marketing website for Fiduciary Capital (AMFI-registered mutual fund distributor, Vasai).
Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion and next-themes.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
cp .env.example .env.local   # fill in SMTP details so the contact form emails enquiries
npm run build
npm start
```

Deploys as-is to Vercel, Netlify, or any Node host. Set the variables from `.env.example` in the host's settings.

`npm run build:preview` creates a static, server-less copy in `out/` for demos (the contact form shows a demo confirmation there).
Serve it with `npx serve out`.

## Where to edit things

| What | File |
| --- | --- |
| Phone, email, address, ARN, social links, client login URL | `lib/site.ts` |
| Services, products, testimonials, achievements, gallery, FAQs, articles | `lib/content.ts` |
| Brand colours (logo blue, peacock green), light and dark theme | `app/globals.css` |
| Calculator maths | `lib/finance.ts` |
| Gallery photos and logo | `public/images/` |

**Before launch:** the testimonials in `lib/content.ts` are samples written for the presentation. Replace them with real, consented
client feedback. Add the Instagram URL in `lib/site.ts` (the icon stays hidden until it is set).

## Pages

Home · About · Achievements & gallery · Testimonials · 6 service pages · 8 product pages · Calculators (SIP, child education,
child wedding, retirement, dream home, dream car, dream vacation, custom goal) · Insights (3 articles) · Contact · Privacy · Terms.
SEO: per-page metadata, Open Graph, JSON-LD (FinancialService), sitemap.xml, robots.txt.
