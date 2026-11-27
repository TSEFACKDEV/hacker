import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getDictionary } from "@/lib/i18n";
import {
  defaultLocale,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { site } from "@/lib/site";

import "../globals.css";

const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e2238",
};

type LocaleParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const resolved: Locale = isLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(resolved);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${dict.home.metaTitle}`,
      template: `%s | ${site.name}`,
    },
    description: dict.meta.description,
    applicationName: site.name,
    openGraph: {
      type: "website",
      locale: resolved === "fr" ? "fr_FR" : "en_GB",
      siteName: site.name,
      title: `${site.name} | ${dict.home.metaTitle}`,
      description: dict.meta.description,
      images: [
        {
          url: "/images/analyste.jpg",
          width: 1400,
          height: 933,
          alt: dict.home.hero.imageAlt,
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: dict.meta.description,
    url: `${site.url}/${locale}`,
  };

  const headerLabels = {
    homeAria: dict.ui.homeAria,
    menuOpen: dict.ui.menuOpen,
    menuClose: dict.ui.menuClose,
    navAria: dict.ui.navAria,
    cta: dict.ui.cta,
    switchLanguage: dict.ui.switchLanguage,
    otherLanguage: dict.ui.otherLanguage,
    tagline: dict.meta.tagline,
  };

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <a className="skip-link" href="#contenu">
          {dict.ui.skip}
        </a>
        <Header locale={locale} labels={headerLabels} />
        <main id="contenu">{children}</main>
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
