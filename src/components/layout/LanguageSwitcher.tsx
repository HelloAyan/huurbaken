"use client";

import { clsx } from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localeLabels, routing } from "@/i18n/routing";

/**
 * NL | EN toggle. Keeps the visitor on the same page: the internal
 * pathname (e.g. `/how-it-works`) is resolved to the localized slug of
 * the target language (`/nl/hoe-het-werkt`).
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("language")} className={className}>
      <ul className="flex items-center rounded-control border border-white/20 p-0.5 text-sm font-semibold">
        {routing.locales.map((target) => {
          const active = target === locale;
          return (
            <li key={target}>
              <Link
                href={pathname}
                locale={target}
                lang={target}
                hrefLang={target}
                aria-current={active ? "true" : undefined}
                aria-label={
                  active ? localeLabels[target].name : t("switchTo", { language: localeLabels[target].name })
                }
                className={clsx(
                  "flex h-8 min-w-10 items-center justify-center rounded-[4px] px-2 transition-colors",
                  active ? "bg-white text-dusk" : "text-white/75 hover:text-white",
                )}
              >
                {localeLabels[target].short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
