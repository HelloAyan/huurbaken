import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

const { contact } = siteConfig;

export function SiteFooter() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  const linkClass = "text-white/75 transition-colors hover:text-white";

  return (
    <footer data-surface="dark" className="bg-dusk-deep text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <Logo tone="light" className="h-9 w-auto" />
          <p className="mt-5 text-white/70">{t("footer.tagline")}</p>
        </div>

        <nav aria-label={t("common.footerNav")}>
          <h2 className="font-display text-base font-semibold text-white">{t("footer.company")}</h2>
          <ul className="mt-4 space-y-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sell" className={linkClass}>
                {t("nav.sell")}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base font-semibold text-white">{t("footer.contact")}</h2>
          <address className="mt-4 space-y-2.5 text-white/75 not-italic">
            <p>
              {siteConfig.legalName}
              <br />
              {contact.address.street}
              <br />
              {contact.address.postalCode} {contact.address.city}
            </p>
            <p>
              <a href={contact.phone.href} className={linkClass}>
                {contact.phone.display}
              </a>
              <br />
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </p>
            <p>{t("footer.hours")}</p>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            {t("footer.legal", { year, register: contact.register })}{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
              {t("nav.privacy")}
            </Link>
          </p>
          <p>{t("footer.demo")}</p>
        </Container>
      </div>
    </footer>
  );
}
