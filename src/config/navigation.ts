import type { AppPathname } from "@/i18n/routing";

type NavKey = "howItWorks" | "whatWeBuy" | "about" | "faq";

export type NavItem = { href: AppPathname; key: NavKey };

/** Main navigation, in display order. Labels live in messages under `nav`. */
export const mainNav: readonly NavItem[] = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/what-we-buy", key: "whatWeBuy" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
];
