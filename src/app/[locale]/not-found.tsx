import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export default function LocaleNotFound() {
  const t = useTranslations();

  return (
    <PageHeader title={t("notFound.title")} lead={t("notFound.body")}>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" size="lg">
          {t("notFound.home")}
        </ButtonLink>
        <ButtonLink href="/sell" size="lg" variant="inverse">
          {t("common.getOffer")}
        </ButtonLink>
      </div>
    </PageHeader>
  );
}
