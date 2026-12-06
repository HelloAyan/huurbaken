import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import nl from "@/messages/nl.json";
import { LEAD_ERROR_CODES } from "@/features/lead/schema";

type Tree = { [key: string]: string | Tree };

/** Flattens nested messages to `a.b.c` → value. */
function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? { ...acc, [path]: value } : { ...acc, ...flatten(value, path) };
  }, {});
}

/** ICU arguments (`{name}`) and rich-text tags (`<link>`) used in a message. */
const tokens = (message: string) =>
  [...message.matchAll(/\{(\w+)\}|<(\w+)>/g)].map((m) => m[1] ?? `<${m[2]}>`).sort();

const catalogs = { en: flatten(en as Tree), nl: flatten(nl as Tree) };

describe("message catalogues", () => {
  it("define exactly the same keys in Dutch and English", () => {
    expect(Object.keys(catalogs.nl).sort()).toEqual(Object.keys(catalogs.en).sort());
  });

  it("use the same placeholders and tags in both languages", () => {
    for (const [key, english] of Object.entries(catalogs.en)) {
      expect(tokens(catalogs.nl[key] ?? ""), key).toEqual(tokens(english));
    }
  });

  it("contain no empty messages", () => {
    for (const [locale, messages] of Object.entries(catalogs)) {
      for (const [key, value] of Object.entries(messages)) {
        expect(value.trim(), `${locale}: ${key}`).not.toBe("");
      }
    }
  });

  it("translate every lead form error code", () => {
    for (const code of LEAD_ERROR_CODES) {
      expect(catalogs.en[`leadForm.errors.${code}`], code).toBeTruthy();
      expect(catalogs.nl[`leadForm.errors.${code}`], code).toBeTruthy();
    }
  });
});
