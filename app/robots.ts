import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const blockedPaths = locales.flatMap((locale) => [
    `/${locale}/mentions-legales`,
    `/${locale}/confidentialite`,
  ]);

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: ["/"],
        disallow: blockedPaths,
      },
      {
        userAgent: "Bingbot",
        allow: ["/"],
        disallow: blockedPaths,
      },
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/", ...blockedPaths],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
