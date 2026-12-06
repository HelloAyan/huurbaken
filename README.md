# Huurbaken

Website for **Huurbaken**, a fictional German company that buys rented homes and apartment buildings directly from their owners. The site has one job: get property owners to leave their details so Huurbaken can contact them.

- **Live:** https://huurbaken.vercel.app <!-- replace with the final URL -->
- **Languages:** Dutch (default) and English, with localized URLs and a language switch on every page
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · next-intl · React Hook Form + Zod

> All company details (address, phone, register number, email) are test data.

---

## Brand identity

### Logo

The mark is a Dutch **stepped gable** (_trapgevel_), a facade shape found from Amsterdam to the Hanseatic towns of northern Germany. Its single lit window is the _baken_ (beacon): a fixed point an owner can steer by, and a sign that the home stays lived in. That ties directly to the main promise: **you sell, your tenants stay.**

The wordmark is set in Funnel Display (weight 650) and converted to outlines, so the logo never depends on a web font. Mark and wordmark share one baseline, and the tops of the tall letters line up with the top of the gable's body.

| File                                                  | Use                                     |
| ----------------------------------------------------- | --------------------------------------- |
| `public/assets/images/logo/huurbaken-logo.svg`        | Logo on light backgrounds               |
| `public/assets/images/logo/huurbaken-logo-light.svg`  | Logo on dark backgrounds                |
| `public/assets/images/logo/huurbaken-mark.svg`        | Mark only                               |
| `public/assets/images/icons/icon-192.png`, `-512.png` | Web app manifest icons (+ maskable 512) |
| `public/assets/images/og-image.png`                   | Social sharing image (1200 × 630)       |
| `src/app/icon.svg`                                    | Favicon (SVG, modern browsers)          |
| `src/app/favicon.ico`                                 | Favicon (ICO, 16 / 32 / 48 px)          |
| `src/app/apple-icon.png`                              | iOS home screen icon (180 px)           |

Images live in `public/assets/images/`. The three favicon files stay in `src/app/`, where Next.js picks them up and adds the `<link>` tags automatically.

Every asset is generated from one source of geometry (`src/components/brand/geometry.ts`) with `npm run brand`. The React `<Logo />` component renders the same paths inline.

### Colours

The palette is taken from a street at dusk: a deep blue-grey sky and facades, and warm light in the windows. Blue-grey reads as calm and trustworthy for a financial decision; the yellow beacon is used only for the action we want people to take.

| Name    | Hex       | Role                                          |
| ------- | --------- | --------------------------------------------- |
| Dusk    | `#1D3646` | Primary brand colour: header, hero, footer    |
| Beacon  | `#F2B33D` | Accent: primary buttons, lit windows, logo    |
| Ink     | `#14232B` | Body text                                     |
| Plaster | `#F2F4F3` | Page background                               |
| Canal   | `#2E6E73` | Links, icons, focus ring on light backgrounds |
| Slate   | `#56676F` | Secondary text                                |

Contrast (WCAG 2.2): Ink on Plaster 14.6:1, Ink on Beacon 8.7:1, white on Dusk 12.6:1, Beacon on Dusk 6.8:1, Canal and Slate on Plaster 5.3:1. All text pairs meet AA.

### Typography

| Font               | Use                          | Licence                   |
| ------------------ | ---------------------------- | ------------------------- |
| **Funnel Display** | Headings, logo wordmark      | SIL Open Font License 1.1 |
| **Funnel Sans**    | Body text, forms, navigation | SIL Open Font License 1.1 |

One superfamily in two cuts: Display has the character for large headings, Sans stays plain and legible at form sizes. Both are self-hosted variable fonts via [Fontsource](https://fontsource.org), so there are no requests to third-party font servers (one less GDPR concern for an EU audience).

---

## Pages

| Page         | Dutch URL                 | English URL        |
| ------------ | ------------------------- | ------------------ |
| Home         | `/nl`                     | `/en`              |
| How it works | `/nl/hoe-het-werkt`       | `/en/how-it-works` |
| What we buy  | `/nl/wat-wij-kopen`       | `/en/what-we-buy`  |
| About us     | `/nl/over-ons`            | `/en/about`        |
| FAQ          | `/nl/veelgestelde-vragen` | `/en/faq`          |
| Get an offer | `/nl/verkopen`            | `/en/sell`         |
| Privacy      | `/nl/privacy`             | `/en/privacy`      |

`/` redirects to `/nl` or `/en` based on a saved choice (cookie) or the browser's language. The language switch keeps visitors on the same page (`/nl/over-ons` ↔ `/en/about`).

## The lead form

The primary goal of the site, so it gets the most care:

- **Above the fold** on the home page, plus a dedicated page (`/sell`) that every call to action points to.
- **Two short steps** (property, then contact details) so the first step asks for nothing personal.
- **One schema, two gates:** the same Zod schema validates instantly in the browser and again in the Server Action. Errors are codes (`postcodeNL`, `phone`, ...) translated on the client, so validation logic has no language.
- **Country-aware postcodes:** `1234 AB` for the Netherlands, five digits for Germany, normalized before delivery.
- **Accessible:** labelled fields, errors linked with `aria-describedby`, focus moves to the first invalid field or the next step, step changes are announced, works with keyboard only.
- **Spam protection:** honeypot field plus a per-IP rate limit (5 per 10 minutes).
- **Delivery:** to a webhook (Make, Zapier, n8n, Slack, your CRM) and/or an email through Resend, configured with environment variables. Without configuration the site runs in demo mode and logs only non-personal fields.

Each submission gets a readable reference (e.g. `HB-261206-K7QM`) that the visitor sees and that is included in the notification.

## Project structure

```
src/
├── app/
│   ├── [locale]/              # Every page lives under the locale segment
│   │   ├── layout.tsx         # Root layout: <html lang>, header, footer, metadata
│   │   ├── page.tsx           # Home
│   │   ├── how-it-works/      # Folder names are the English keys;
│   │   ├── what-we-buy/       # Dutch slugs are mapped in i18n/routing.ts
│   │   ├── about/
│   │   ├── faq/
│   │   ├── sell/              # Conversion page with the full form
│   │   ├── privacy/
│   │   ├── not-found.tsx      # Localized 404
│   │   └── [...rest]/         # Sends unknown paths to the localized 404
│   ├── global-not-found.tsx   # 404 outside the locale tree
│   ├── sitemap.ts, robots.ts, manifest.ts
│   ├── icon.svg, favicon.ico, apple-icon.png
│   └── globals.css            # Design tokens (Tailwind @theme) and base styles
├── components/
│   ├── brand/                 # Logo geometry, outlined wordmark, <Logo />
│   ├── illustrations/         # Hero street: geometry (pure data) + SVG component
│   ├── layout/                # Header, navigation, language switch, footer
│   ├── sections/              # Page sections (hero, comparison, steps, FAQ, ...)
│   ├── seo/                   # JSON-LD
│   └── ui/                    # Button, Container, headings, links
├── features/
│   └── lead/                  # Everything about the lead form
│       ├── schema.ts          # Zod schema shared by client and server
│       ├── actions.ts         # Server Action: validate, rate limit, deliver
│       ├── deliver.ts         # Webhook / Resend delivery (server only)
│       ├── rate-limit.ts, reference.ts
│       └── components/        # <LeadForm /> and accessible field primitives
├── config/                    # Site details, navigation, content order, env
├── i18n/                      # Locales, localized pathnames, navigation helpers
├── lib/                       # SEO metadata and structured data helpers
├── messages/                  # nl.json, en.json: every word on the site
├── types/                     # Type-safe message keys for next-intl
└── proxy.ts                   # Locale detection, redirects and slug rewrites
public/assets/images/          # Logo files, app icons, social sharing image
scripts/brand/                 # Generates logo, favicon and social image files
tests/                         # Vitest unit tests
```

Conventions: copy lives only in `src/messages`, and the order of repeated content lives in `src/config/content.ts`, so components contain no text. Message keys are type-checked; a test keeps the Dutch and English catalogues in sync, including placeholders.

## Getting started

Requires Node.js 22.18 or later.

```bash
npm install
cp .env.example .env.local   # optional: lead delivery settings
npm run dev                  # http://localhost:3000
```

| Script          | What it does                                        |
| --------------- | --------------------------------------------------- |
| `npm run dev`   | Development server                                  |
| `npm run build` | Production build (all pages prerendered)            |
| `npm run check` | Type check, lint, unit tests and formatting check   |
| `npm test`      | Unit tests (schema, routing, message parity, utils) |
| `npm run brand` | Regenerate logo, favicon and social image files     |

### Environment variables

| Variable               | Required           | Purpose                                            |
| ---------------------- | ------------------ | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Canonical URLs, hreflang, sitemap, Open Graph      |
| `LEAD_WEBHOOK_URL`     | No                 | Receives each lead as JSON                         |
| `RESEND_API_KEY`       | No                 | Sends an email per lead (with `LEAD_NOTIFY_EMAIL`) |
| `LEAD_NOTIFY_EMAIL`    | No                 | Inbox that receives lead emails                    |
| `LEAD_FROM_EMAIL`      | No                 | Sender address on a domain verified in Resend      |

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js preset needs no changes.
3. Add `NEXT_PUBLIC_SITE_URL` (for example `https://huurbaken.vercel.app`) and any lead delivery variables.
4. Deploy. Vercel serves the site over HTTPS on a `*.vercel.app` domain.

Every push to `main` redeploys, and GitHub Actions runs the full check (types, lint, tests, formatting, build) on each push and pull request.

## Quality notes

- **Performance:** every page is prerendered to static HTML. The only client JavaScript is the lead form, the mobile menu and the language switch. The hero animation is CSS only.
- **Accessibility:** semantic landmarks, skip link, visible focus rings in both colour contexts, `prefers-reduced-motion` respected, native `<details>` for the FAQ, a real `<table>` for the comparison (stacked on phones).
- **SEO:** localized titles and descriptions, canonical and `hreflang` links (plus `x-default`), localized sitemap with alternates, Organization and FAQPage structured data, Open Graph and Twitter cards.
- **Security:** strict security headers, server-side validation of all input, no third-party scripts or fonts.
- **Responsive:** designed for phone, tablet and desktop. The comparison table stacks below 768 px, the menu collapses below 1024 px.
#   h u u r b a k e n  
 