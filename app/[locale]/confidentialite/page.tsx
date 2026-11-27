import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { getNavigation } from "@/lib/site";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.privacyPage.metaTitle,
    description: dict.privacyPage.metaDescription,
    path: "/confidentialite",
    noindex: true,
  });
}

export default async function ConfidentialitePage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.privacyPage;
  const homeLabel = getNavigation(locale)[0].label;
  const legalText = dict.ui.legal;

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[
          { label: homeLabel, href: localePath(locale, "/") },
          { label: copy.metaTitle },
        ]}
        eyebrow={copy.eyebrow}
        title={copy.title}
      />

      <section className="section">
        <div className="container-page container-narrow prose">
          <p className="updated">{copy.updated}</p>
          <p>{copy.intro}</p>

          {copy.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {"paragraphs" in section && section.paragraphs
                ? section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))
                : null}
              {"list" in section && section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          <div className="notice mt-4">
            <span className="notice-title">{copy.noticeTitle}</span>
            <p>{copy.noticeText}</p>
            <p className="mt-2">
              <Link href={localePath(locale, "/mentions-legales")}>
                {legalText}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
