import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MainNav } from "./MainNav";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  const t = useTranslations();
  const items = mainNav.map((item) => ({ href: item.href, label: t(`nav.${item.key}`) }));

  return (
    <header data-surface="dark" className="sticky top-0 z-40 border-b border-white/10 bg-dusk text-white">
      <Container className="flex h-[4.5rem] items-center gap-6">
        <Link href="/" aria-label={t("common.homeLink")} className="-m-1 shrink-0 rounded-sm p-1">
          <Logo tone="light" title="" className="h-8 w-auto sm:h-9" />
        </Link>

        <MainNav items={items} label={t("common.primaryNav")} className="ml-6 hidden lg:flex" />

        <div className="ml-auto flex items-center gap-3">
          <LanguageSwitcher />
          <div className="hidden lg:block">
            <ButtonLink href="/sell">{t("common.getOffer")}</ButtonLink>
          </div>
          <MobileNav
            items={items}
            labels={{
              nav: t("common.primaryNav"),
              open: t("common.openMenu"),
              close: t("common.closeMenu"),
              cta: t("common.getOffer"),
              call: t("common.callUs", { phone: siteConfig.contact.phone.display }),
            }}
            phoneHref={siteConfig.contact.phone.href}
          />
        </div>
      </Container>
    </header>
  );
}
