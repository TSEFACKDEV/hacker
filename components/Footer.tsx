import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getDictionary } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/i18n/config";
import { getFooterServices, getNavigation, site } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const navigation = getNavigation(locale);
  const footerServices = getFooterServices(locale);
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";

  return (
    <footer className="site-footer bg-navy text-[0.9rem] text-[#a9bed0]">
      <div className="container-page">
        <div className="grid gap-10 py-13 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12 lg:py-16">
          <div className="md:col-span-2 lg:col-span-1">
            <Link
              href={localePath(locale, "/")}
              aria-label={dict.ui.homeAria}
              className="mb-4 inline-block no-underline"
            >
              <Logo light tagline={dict.meta.tagline} />
            </Link>
            <p className="max-w-[320px] text-[0.88rem] leading-[1.7]">
              {dict.ui.footerAbout}
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-white">
              {dict.ui.footerNavigation}
            </h2>
            <ul className="m-0 list-none p-0">
              {navigation.map((item) => (
                <li key={item.href} className="mb-2.5">
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-[#a9bed0] no-underline hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-white">
              {dict.ui.footerServices}
            </h2>
            <ul className="m-0 list-none p-0">
              {footerServices.map((item) => (
                <li key={item.href} className="mb-2.5">
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-[#a9bed0] no-underline hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-white">
              {dict.ui.footerContact}
            </h2>
            <p className="mb-5 max-w-[280px] text-[0.88rem] leading-[1.7]">
              {dict.ui.footerContactText}
            </p>
            <Link
              href={localePath(locale, "/contact")}
              className="btn btn-light"
            >
              {dict.ui.footerContactCta}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-5 text-[0.8rem] text-[#8ba4b8] md:flex-row md:items-center">
          <p className="m-0">
            © {new Date().getFullYear()} {site.name}. {dict.ui.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={localePath(locale, "/mentions-legales")}
              className="text-[#a9bed0] no-underline hover:text-white hover:underline"
            >
              {dict.ui.legal}
            </Link>
            <Link
              href={localePath(locale, "/confidentialite")}
              className="text-[#a9bed0] no-underline hover:text-white hover:underline"
            >
              {dict.ui.privacy}
            </Link>
            <Link
              href={localePath(otherLocale, "/")}
              lang={otherLocale}
              hrefLang={otherLocale}
              className="footer-language"
            >
              {dict.ui.otherLanguage}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
