"use client";

import { clsx } from "clsx";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";

type MainNavProps = {
  items: { href: AppPathname; label: string }[];
  label: string;
  className?: string;
};

/** Desktop navigation. Marks the current page with aria-current. */
export function MainNav({ items, label, className }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const current = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={clsx(
                  "relative rounded-control px-3 py-2 text-[0.975rem] font-medium transition-colors",
                  current ? "text-white" : "text-white/75 hover:text-white",
                  // Current page: a short beacon underline.
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-beacon",
                  current ? "after:opacity-100" : "after:opacity-0",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
