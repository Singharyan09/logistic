# Haulix Logistics: Next.js + Tailwind

A practice logistics company website built with **Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4**. The brand and data are fictional.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

## Structure
```
src/
  app/
    layout.tsx            Fonts (next/font), metadata template, Header/Footer
    globals.css           Tailwind import + @theme tokens (colours, fonts, shadows, keyframes) + .btn utilities
    page.tsx              Home
    services/page.tsx
    about/page.tsx
    contact/page.tsx
    api/quote/route.ts    POST endpoint: server-side validation, saves to Postgres
  db/
    schema.ts             Drizzle table definitions (quotes)
    index.ts              Lazy Postgres connection (getDb)
  components/
    Header.tsx            (client) active link, sticky shadow, mobile menu
    Footer.tsx, Logo.tsx, Icon.tsx, BackToTop.tsx
    Reveal.tsx            (client) scroll-in animation
    ui.tsx                SectionHeading, PageHero, CheckList, Feature, IconCard, CtaBanner
    sections/             Hero, Stats, Industries, Fleet, Locations, Storage, Partners,
                          Testimonials, Faq, Contact, QuoteForm
  lib/
    site.ts               Brand, contact details, nav
    data.ts               Fleet, storage, industries, locations, testimonials, FAQs, stats
    quote.ts              Shared validation used by the form and the API
    email.ts              Customer quote confirmation email (Resend)
```

Only the interactive components are `"use client"`. Everything else is a Server Component, and all pages are prerendered as static HTML.

## Notes
- `cacheComponents` is on (the Next 16 default). Avoid `new Date()` and `Math.random()` in server-rendered code; that's why the copyright year lives in `site.ts`.
- Photos live in `public/images/` (WebP) and are rendered with `next/image`. Paths are set per item in `src/lib/data.ts`.
- All photos are openly licensed (CC0 / CC BY / CC BY-SA, sourced via Openverse). Attribution is required: it is listed in `src/lib/credits.ts` and shown on the `/credits` page, linked from the footer. Keep both in sync if you swap an image.
- Quote requests are stored in the `quotes` table (Postgres via Drizzle ORM). Migrations live in `drizzle/`.

## Database
```bash
cp .env.example .env.local   # set DATABASE_URL (Neon, Supabase, Vercel Postgres, local...)
npm run db:migrate           # create the tables
npm run db:studio            # browse submitted quotes
```
After changing `src/db/schema.ts`, run `npm run db:generate` to create a new migration, then `npm run db:migrate`.

## Email
After a quote is saved, the customer gets a confirmation email with their reference, sent via [Resend](https://resend.com) after the response so the form stays fast. Set `RESEND_API_KEY` and `EMAIL_FROM` in `.env.local` (see `.env.example`). If they're missing, the quote is still saved and the email is skipped with a warning in the server logs. To send to any customer, `EMAIL_FROM` must use a domain you've verified in Resend.
