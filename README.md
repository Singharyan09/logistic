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
    api/quote/route.ts    POST endpoint with server-side validation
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
```

Only the interactive components are `"use client"`. Everything else is a Server Component, and all pages are prerendered as static HTML.

## Notes
- `cacheComponents` is on (the Next 16 default). Avoid `new Date()` and `Math.random()` in server-rendered code; that's why the copyright year lives in `site.ts`.
- To add photos, create a `public/` folder, put them there and use `next/image` in `Hero.tsx` and the card components.
- To make the quote form do something real, extend `api/quote/route.ts` to save to a DB or send email (Resend, Nodemailer).
