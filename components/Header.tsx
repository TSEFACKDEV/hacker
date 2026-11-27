"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import {
  localePath,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config";
import { getNavigation } from "@/lib/site";

type HeaderLabels = {
  homeAria: string;
  menuOpen: string;
  menuClose: string;
  navAria: string;
  cta: string;
  switchLanguage: string;
  otherLanguage: string;
  tagline: string;
};

type HeaderProps = {
  locale: Locale;
  labels: HeaderLabels;
};

export function Header({ locale, labels }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navigation = getNavigation(locale);
  const currentPath = stripLocale(pathname);
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  const switchHref = localePath(otherLocale, currentPath);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1280) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-[100] border-b border-line bg-white">
      <div className="container-page flex min-h-[78px] items-center justify-between gap-4 xl:gap-6">
        <Link
          href={localePath(locale, "/")}
          aria-label={labels.homeAria}
          className="shrink-0 text-ink no-underline hover:text-ink"
        >
          <Logo tagline={labels.tagline} />
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded border border-line-strong bg-white text-ink xl:hidden"
        >
          <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
          </span>
          <span className="visually-hidden">
            {open ? labels.menuClose : labels.menuOpen}
          </span>
        </button>

        <nav
          id="navigation"
          aria-label={labels.navAria}
          className={cn(
            "absolute inset-x-0 top-full flex-col gap-0.5 border-b border-line bg-white px-6 pb-5 pt-3.5 shadow-[0_12px_24px_rgba(14,34,56,0.06)] xl:static xl:flex xl:flex-row xl:items-center xl:gap-1.5 xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none",
            open ? "flex" : "hidden",
          )}
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? currentPath === "/"
                : currentPath.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded border-l-2 border-transparent px-2.5 py-3 text-base font-medium text-ink-soft no-underline hover:bg-paper hover:text-ink xl:rounded xl:border-l-0 xl:px-3 xl:py-[9px] xl:text-[0.925rem]",
                  active &&
                    "border-accent bg-paper text-accent-dark xl:rounded-none xl:bg-transparent xl:text-accent-dark xl:shadow-[inset_0_-2px_0_#0f6b85]",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <span className="mt-2.5 xl:ml-2.5 xl:mt-0">
            <Link
              href={localePath(locale, "/contact#formulaire")}
              className="btn btn-primary btn-sm w-full whitespace-nowrap xl:w-auto"
            >
              {labels.cta}
            </Link>
          </span>

          <Link
            href={switchHref}
            lang={otherLocale}
            hrefLang={otherLocale}
            aria-label={labels.switchLanguage}
            className="language-switch"
          >
            {labels.otherLanguage}
          </Link>
        </nav>
      </div>
    </header>
  );
}
