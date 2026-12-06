import { Building, Building2, Hammer, House, Layers, Store, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { PROPERTY_TYPE_ITEMS, type PropertyTypeItem } from "@/config/content";

const icons: Record<PropertyTypeItem, LucideIcon> = {
  house: House,
  apartment: Building,
  building: Building2,
  mixed: Store,
  portfolio: Layers,
  renovation: Hammer,
};

export function PropertyTypes({ className }: { className?: string }) {
  const t = useTranslations("propertyTypes.items");

  return (
    <ul className={className ?? "grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"}>
      {PROPERTY_TYPE_ITEMS.map((item) => {
        const Icon = icons[item];
        return (
          <li key={item} className="border-t border-line pt-6">
            <Icon aria-hidden className="size-7 text-canal" strokeWidth={1.6} />
            <h3 className="mt-4 text-display-sm">{t(`${item}.title`)}</h3>
            <p className="mt-2 text-slate">{t(`${item}.body`)}</p>
          </li>
        );
      })}
    </ul>
  );
}
