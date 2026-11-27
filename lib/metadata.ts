import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { site } from "@/lib/site";

type PageMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
};

export function buildPageMetadata({
  locale,
  title,
  description,
  path,
  image,
  noindex = false,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const localizedPath = path === "/" ? `/${locale}` : `/${locale}${path}`;

  const languages = Object.fromEntries(
    locales.map((entry) => [
      entry,
      `/${entry}${path === "/" ? "" : path}`,
    ]),
  );

  return {
    title: absoluteTitle ? { absolute: `${title} | ${site.name}` } : title,
    description,
    alternates: {
      canonical: localizedPath,
      languages,
    },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: localizedPath,
      images: image
        ? [
            {
              url: image,
              width: 1400,
              height: 933,
              alt: title,
            },
          ]
        : undefined,
    },
  };
}
