import type { MetadataRoute } from "next";
import { locales, localePath } from "@/lib/i18n/config";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/methode", priority: 0.8, changeFrequency: "yearly" as const },
    { path: "/a-propos", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  ];

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${site.url}${localePath(locale, route.path)}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((entry) => [
            entry,
            `${site.url}${localePath(entry, route.path)}`,
          ]),
        ),
      },
    })),
  );
}
