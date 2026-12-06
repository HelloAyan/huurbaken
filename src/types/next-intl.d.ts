import type { routing } from "@/i18n/routing";
import type messages from "@/messages/en.json";

/**
 * Makes locales and message keys type-safe across the app:
 * `t("home.hero.title")` fails to compile if the key does not exist.
 * English is the reference catalogue; tests/messages.test.ts keeps
 * Dutch in sync with it.
 */
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
