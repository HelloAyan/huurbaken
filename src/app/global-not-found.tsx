import "@fontsource-variable/funnel-display/wght.css";
import "@fontsource-variable/funnel-sans/wght.css";
import "./globals.css";

import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { buttonStyles } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "404 | Huurbaken",
  robots: { index: false },
};

/**
 * Fallback for URLs outside the locale tree, which the proxy does not
 * rewrite (for example a missing file). Bilingual because no locale is
 * known here. Uses next/link directly: the i18n Link needs a locale context.
 */
export default function GlobalNotFound() {
  return (
    <html lang="nl">
      <body data-surface="dark" className="flex min-h-dvh items-center bg-dusk text-white">
        <main className="mx-auto w-full max-w-[40rem] px-6 py-20">
          <Logo tone="light" className="h-9 w-auto" />
          <h1 className="mt-12 text-display-lg">Pagina niet gevonden</h1>
          <p lang="en" className="mt-2 text-lead text-white/70">
            Page not found
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/nl" className={buttonStyles({ size: "lg" })}>
              Naar de homepage
            </Link>
            <Link href="/en" lang="en" className={buttonStyles({ size: "lg", variant: "inverse" })}>
              Go to the homepage
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
