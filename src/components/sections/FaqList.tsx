import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { textLinkStyles } from "@/components/ui/TextLink";
import { FAQ_ITEMS, type FaqItem } from "@/config/content";
import { Link } from "@/i18n/navigation";

/**
 * Questions as native <details> elements: keyboard and screen reader
 * support for free, works without JavaScript, and the answers stay in
 * the HTML for search engines.
 */
export function FaqList({ items = FAQ_ITEMS }: { items?: readonly FaqItem[] }) {
  const t = useTranslations("faq.items");

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {t(`${item}.q`)}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-canal transition-transform duration-200 group-open:rotate-45"
              strokeWidth={2.25}
            />
          </summary>
          <p className="max-w-[44rem] pr-10 pb-6 text-slate">
            {t.rich(`${item}.a`, {
              link: (chunks) => (
                <Link href="/privacy" className={textLinkStyles}>
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </details>
      ))}
    </div>
  );
}
