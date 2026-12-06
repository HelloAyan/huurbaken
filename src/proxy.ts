import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation (cookie → Accept-Language → default), redirects
 * from `/` to `/nl` or `/en`, and rewrites of localized slugs
 * (e.g. `/nl/hoe-het-werkt` → `/nl/how-it-works`).
 */
export default createMiddleware(routing);

export const config = {
  // Skip Next.js internals and any path containing a dot (static files,
  // favicon.ico, sitemap.xml, robots.txt, icon.svg, ...).
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
