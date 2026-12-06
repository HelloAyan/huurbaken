# Huurbaken

Marketing website for **Huurbaken**, a fictional German company that buys rented homes and apartment buildings directly from their owners. The site has one job: get property owners to leave their details so Huurbaken can contact them.

- **Live:** https://huurbaken.vercel.app <!-- replace with the final URL -->
- **Languages:** Dutch (default) and English, with localized URLs and a language switch on every page
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · next-intl · React Hook Form + Zod · Nodemailer · Vitest

> Huurbaken is not a real company. The address, phone number, register number and email address are test data.

## Contents

- [Quick start](#quick-start)
- [What the site does](#what-the-site-does)
- [Pages](#pages)
- [The lead form](#the-lead-form)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Common tasks](#common-tasks)
- [Brand identity](#brand-identity)
- [Testing and CI](#testing-and-ci)
- [Deployment](#deployment)
- [Quality notes](#quality-notes)
- [Known limitations](#known-limitations)

---

## Quick start

Requires **Node.js 22.18 or later** and npm.

```bash
git clone https://github.com/HelloAyan/huurbaken.git
cd huurbaken
npm install
cp .env.example .env.local   # optional: lead delivery settings
npm run dev                  # http://localhost:3000
```

The site runs without any configuration. Until a delivery channel is set up, submitted leads are only logged (see [Delivery](#delivery)).

| Script              | What it does                                                   |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | Development server                                             |
| `npm run build`     | Production build (every page prerendered to static HTML)       |
| `npm start`         | Serve the production build                                     |
| `npm run check`     | Type check, lint, unit tests and formatting check (same as CI) |
| `npm test`          | Unit tests once (`npm run test:watch` to re-run on change)     |
| `npm run typecheck` | Generate Next.js route types, then run `tsc`                   |
| `npm run lint`      | ESLint                                                         |
| `npm run format`    | Format every file with Prettier (`format:check` only verifies) |
| `npm run brand`     | Regenerate logo, favicon, app icon and social image files      |

## What the site does

- **Turns visitors into leads.** A two-step form sits above the fold on the home page, and every call to action leads to a dedicated form page.
- **Speaks two languages.** Dutch and English, each with its own URLs (`/nl/over-ons` and `/en/about`). Switching language keeps the visitor on the same page.
- **Loads fast.** All pages are static HTML. The only client-side JavaScript is the lead form, the mobile menu and the language switch.
- **Works for everyone.** Keyboard-only use, screen reader announcements, visible focus rings and reduced-motion support.
- **Is easy to find.** Localized titles and descriptions, `hreflang` links, a localized sitemap and structured data for Google.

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

`/` redirects to `/nl` or `/en`: first by the language the visitor chose before (saved in a cookie), then by the browser's language, and otherwise to Dutch. Unknown URLs show a branded 404 page in the right language.

## The lead form

The form is the reason the site exists, so it gets the most care.

**Experience**

- **Two short steps:** first the property (country, postcode, house number, type, number of rental units, tenancy), then the owner's contact details. The first step asks for nothing personal.
- **Country-aware postcodes:** `1234 AB` for the Netherlands, five digits for Germany. Postcodes are normalized before delivery (`1234ab` becomes `1234 AB`).
- **Accessible:** every field has a label, errors are linked with `aria-describedby`, focus moves to the first invalid field or to the next step, and step changes are announced to screen readers.
- **Confirmation:** after sending, the visitor sees a reference such as `HB-261206-K7QM`, short enough to read out on the phone. The same reference is in the notification you receive.

**Validation**

One Zod schema ([`src/features/lead/schema.ts`](src/features/lead/schema.ts)) checks the input twice: instantly in the browser, and again in the Server Action, which treats all input as untrusted. The schema returns error codes (`postcodeNL`, `phone`, ...) instead of sentences, and the form translates them, so the validation logic works the same in every language.

**Spam protection**

- A hidden honeypot field. When a bot fills it in, the server answers as if the lead was accepted and discards it.
- A rate limit of 5 submissions per visitor (IP address) per 10 minutes.

### Delivery

[`src/features/lead/deliver.ts`](src/features/lead/deliver.ts) sends each lead to every channel that is configured:

| Channel   | Enabled when                        | What you receive                                                 |
| --------- | ----------------------------------- | ---------------------------------------------------------------- |
| Webhook   | `LEAD_WEBHOOK_URL` is set           | A JSON `POST` (Make, Zapier, n8n, Slack, your own CRM)           |
| Email     | `SMTP_HOST` and `LEAD_NOTIFY_EMAIL` | A plain-text email through your SMTP server (Gmail, Brevo, SES…) |
| Demo mode | Neither of the above                | A server log line with non-personal fields only                  |

Webhook payload:

```json
{
  "type": "lead.created",
  "data": {
    "country": "NL",
    "postcode": "1234 AB",
    "houseNumber": "12",
    "propertyType": "building",
    "units": 6,
    "tenancy": "full",
    "name": "Anna de Vries",
    "email": "anna@example.com",
    "phone": "+31 6 12345678",
    "preferredContact": "phone",
    "message": "",
    "consent": true,
    "reference": "HB-261206-K7QM",
    "locale": "nl",
    "submittedAt": "2026-12-06T09:30:00.000Z"
  }
}
```

The email is sent with [Nodemailer](https://nodemailer.com) over SMTP ([`src/lib/mailer.ts`](src/lib/mailer.ts)), so any email provider works and switching provider only means changing the `SMTP_*` variables. The subject line has the reference, property type and postcode. Its _Reply-To_ is the owner's address, so you can answer straight from your inbox.

If a configured channel fails or stops responding (8-second timeout), the visitor sees an error and can try again. They are never told their details arrived when they did not.

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local` for local development, or add the variables in your hosting dashboard.

| Variable               | Required           | Purpose                                                                      |
| ---------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Canonical URLs, `hreflang`, sitemap, Open Graph. No trailing slash.          |
| `LEAD_WEBHOOK_URL`     | No                 | Receives each lead as JSON                                                   |
| `LEAD_NOTIFY_EMAIL`    | No                 | Inbox that receives lead emails                                              |
| `SMTP_HOST`            | For email          | SMTP server, e.g. `smtp.gmail.com`. Email is off while it is empty.          |
| `SMTP_PORT`            | No                 | `587` (STARTTLS, default) or `465` (TLS)                                     |
| `SMTP_USER`            | For email          | SMTP login, e.g. your Gmail address                                          |
| `SMTP_PASS`            | For email          | SMTP password; for Gmail an App Password                                     |
| `SMTP_FROM`            | No                 | Sender shown in the email. Default: `Huurbaken <no-reply@huurbaken.example>` |

- `NEXT_PUBLIC_SITE_URL` is written into the pages at build time, so set it **before** building. Without it, URLs fall back to `https://huurbaken.vercel.app`.
- The other variables are read on the server only and validated with Zod ([`src/config/env.ts`](src/config/env.ts)). A malformed URL, email address or port raises an error instead of failing silently. Empty values count as "not set".

**Sending through Gmail**

1. Turn on 2-Step Verification for the Google account.
2. Create an App Password at <https://myaccount.google.com/apppasswords>. Your normal password does not work over SMTP.
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER` to the Gmail address and `SMTP_PASS` to the App Password.

Gmail sends from the account's own address unless `SMTP_FROM` is a verified "Send mail as" alias, and it limits how many emails an account can send per day. That is plenty for lead notifications; for higher volumes or a sender on your own domain, use a transactional provider such as Brevo or Amazon SES with the same variables.

## Project structure

```
src/
├── app/
│   ├── [locale]/              # Every page lives under the locale segment
│   │   ├── layout.tsx         # Root layout: <html lang>, fonts, header, footer, metadata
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
├── config/                    # Company details, navigation, content order, env
├── i18n/                      # Locales, localized pathnames, navigation helpers
├── lib/                       # SEO metadata, structured data, SMTP mailer
├── messages/                  # nl.json, en.json: every word on the site
├── types/                     # Type-safe message keys for next-intl
└── proxy.ts                   # Locale detection, redirects and slug rewrites
public/assets/images/          # Logo files, app icons, social sharing image
scripts/brand/                 # Generates logo, favicon and social image files
tests/                         # Vitest unit tests
```

**Conventions**

- Components contain no text. All copy lives in `src/messages/*.json`, and the order of repeated content (FAQ questions, process steps, ...) lives in `src/config/content.ts`.
- Message keys are type-checked: a typo in a key is a TypeScript error.
- Imports use the `@/` alias for `src/`.
- `src/proxy.ts` is the Next.js 16 name for what older versions called `middleware.ts`.

**Where to change what**

| To change ...                                 | Edit                                              |
| --------------------------------------------- | ------------------------------------------------- |
| Any text on the site                          | `src/messages/nl.json` and `src/messages/en.json` |
| Company name, address, phone, email, register | `src/config/site.ts`                              |
| Which FAQ items, steps or sections are shown  | `src/config/content.ts`                           |
| Main navigation                               | `src/config/navigation.ts`                        |
| URL slugs per language                        | `src/i18n/routing.ts`                             |
| Colours, fonts, spacing                       | `src/app/globals.css` (Tailwind `@theme`)         |
| Form fields and validation rules              | `src/features/lead/`                              |
| Email provider or sender                      | `SMTP_*` variables (code: `src/lib/mailer.ts`)    |
| Security headers                              | `next.config.ts`                                  |

## Common tasks

### Edit text

Change the same key in both `src/messages/nl.json` and `src/messages/en.json`. A unit test fails if the two files have different keys, different placeholders (such as `{email}`) or an empty message, so a missing translation cannot slip through.

### Add a page

1. Create `src/app/[locale]/<english-key>/page.tsx`. [`privacy/page.tsx`](src/app/[locale]/privacy/page.tsx) is a short example to copy: it sets the locale and builds its metadata with `buildPageMetadata`.
2. Add the path, with a slug per language, to `pathnames` in [`src/i18n/routing.ts`](src/i18n/routing.ts). The sitemap, the language switch and the Dutch URL rewrite pick it up from there.
3. Add the page key to `PageKey` in [`src/lib/seo.ts`](src/lib/seo.ts), and add its `meta.<key>.title`, `meta.<key>.description` and page copy to both message files.
4. To show it in the menu, add it to [`src/config/navigation.ts`](src/config/navigation.ts) with a `nav.<key>` label.
5. Run `npm run check`.

The page is prerendered for both languages automatically.

### Regenerate brand assets

All logo and icon files are generated from one source of geometry, [`src/components/brand/geometry.ts`](src/components/brand/geometry.ts). After changing it, run:

```bash
npm run brand
```

This rewrites the files in `public/assets/images/` and the favicons in `src/app/`. It uses `sharp`, which is installed together with Next.js.

The wordmark is stored as vector outlines in `src/components/brand/wordmark.ts`. Regenerate it only when the logo text or weight changes. This needs Python 3, and `npm install` must have run first because the script reads the font from `node_modules`:

```bash
pip install fonttools brotli uharfbuzz
python3 scripts/brand/outline_wordmark.py
npm run brand
```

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

The files in `public/` are served at fixed URLs (`/assets/images/...`) because the web app manifest, social networks and Google link to them directly. The three favicon files stay in `src/app/`, where Next.js picks them up and adds the `<link>` tags automatically. On the pages themselves, the `<Logo />` component renders the same paths inline.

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

## Testing and CI

Unit tests live in `tests/` and run with Vitest:

| Test file             | Checks                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `lead-schema.test.ts` | Form validation (postcodes per country, phone numbers, message length, error codes)          |
| `lead-utils.test.ts`  | Rate limiter and lead reference format                                                       |
| `messages.test.ts`    | Dutch and English have the same keys and placeholders, no empty text, every error translated |
| `routing.test.ts`     | Every page has a valid slug per language, no duplicate URLs, navigation links exist          |

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs on every push to `main` and on every pull request: type check, lint, tests, formatting check and a production build. Run `npm run check` locally before pushing to catch the same problems.

## Deployment

The site is built for [Vercel](https://vercel.com):

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js preset needs no changes.
3. Add `NEXT_PUBLIC_SITE_URL` (for example `https://huurbaken.vercel.app`) and any lead delivery variables.
4. Deploy. Vercel serves the site over HTTPS on a `*.vercel.app` domain.

Every push to `main` redeploys. Any other host that runs Next.js on Node.js 22.18+ works too: run `npm run build`, then `npm start`.

## Quality notes

- **Performance:** every page is prerendered to static HTML. The only client JavaScript is the lead form, the mobile menu and the language switch. The hero animation is CSS only.
- **Accessibility:** semantic landmarks, skip link, visible focus rings in both colour contexts, `prefers-reduced-motion` respected, native `<details>` for the FAQ, a real `<table>` for the comparison (stacked on phones).
- **SEO:** localized titles and descriptions, canonical and `hreflang` links (plus `x-default`), localized sitemap with alternates, Organization and FAQPage structured data, Open Graph and Twitter cards.
- **Security:** strict security headers (`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `nosniff`), server-side validation of all input, no third-party scripts or fonts.
- **Responsive:** designed for phone, tablet and desktop. The comparison table stacks below 768 px, the menu collapses below 1024 px.

## Known limitations

- **The rate limit is kept in memory.** On serverless hosting each instance counts on its own, so it slows spam down but is not a hard limit. For a strict limit, replace the store in [`src/features/lead/rate-limit.ts`](src/features/lead/rate-limit.ts) with Redis or Upstash; the interface stays the same.
- **The site does not store leads.** It only forwards them to the webhook and/or email. Connect the webhook to a CRM or spreadsheet to keep a record.
- **Demo content.** The company details and the privacy statement are examples and need real content before the site goes live.
