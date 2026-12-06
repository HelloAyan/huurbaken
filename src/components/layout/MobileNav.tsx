"use client";

import { clsx } from "clsx";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";

type MobileNavProps = {
  items: { href: AppPathname; label: string }[];
  labels: { nav: string; open: string; close: string; cta: string; call: string };
  phoneHref: string;
};

/** Disclosure-style menu for screens below `lg`. */
export function MobileNav({ items, labels, phoneHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close after navigating. Adjusting state during render (rather than in
  // an effect) avoids rendering the stale open panel for one frame.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 flex size-11 items-center justify-center rounded-control text-white hover:bg-white/10"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-white/10 bg-dusk shadow-[0_24px_40px_-24px_rgb(0_0_0/0.5)]"
      >
        <nav aria-label={labels.nav} className="mx-auto max-w-[76rem] px-5 pt-2 pb-6 sm:px-8">
          <ul className="divide-y divide-white/10">
            {items.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={clsx(
                      "flex items-center py-4 text-lg font-medium",
                      current ? "text-beacon" : "text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link href="/sell" className={buttonStyles({ size: "lg", className: "w-full" })}>
              {labels.cta}
            </Link>
            <a
              href={phoneHref}
              className={buttonStyles({ variant: "inverse", size: "lg", className: "w-full" })}
            >
              <Phone aria-hidden className="size-4" />
              {labels.call}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
