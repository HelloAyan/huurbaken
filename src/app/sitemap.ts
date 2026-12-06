import type { MetadataRoute } from "next";
import { type AppPathname, routing } from "@/i18n/routing";
import { absoluteUrl, localizedPath } from "@/lib/seo";

const PRIORITY: Partial<Record<AppPathname, number>> = { "/": 1, "/sell": 0.9, "/privacy": 0.2 };

/** One entry per page and locale, each listing its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pathnames = Object.keys(routing.pathnames) as AppPathname[];
  const lastModified = new Date();

  return pathnames.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, href)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: PRIORITY[href] ?? 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(localizedPath(l, href))])),
      },
    })),
  );
}
