import { describe, expect, it } from "vitest";
import { mainNav } from "@/config/navigation";
import { routing } from "@/i18n/routing";

const entries = Object.entries(routing.pathnames);

describe("localized routing", () => {
  it("gives every page a slug in every locale", () => {
    for (const [internal, localized] of entries) {
      if (typeof localized === "string") continue; // same slug everywhere
      for (const locale of routing.locales) {
        expect(localized[locale], `${internal} (${locale})`).toMatch(/^\/[a-z0-9-/]*$/);
      }
    }
  });

  it("never maps two pages to the same URL in one locale", () => {
    for (const locale of routing.locales) {
      const slugs = entries.map(([, localized]) =>
        typeof localized === "string" ? localized : localized[locale],
      );
      expect(new Set(slugs).size, locale).toBe(slugs.length);
    }
  });

  it("only links navigation to known pages", () => {
    for (const item of mainNav) {
      expect(Object.keys(routing.pathnames)).toContain(item.href);
    }
  });
});
