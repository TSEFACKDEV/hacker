import type { Metadata } from "next";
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
    title: dict.legalPage.metaTitle,
    description: dict.legalPage.metaDescription,
    path: "/mentions-legales",
    noindex: true,
  });
}

export default async function MentionsLegalesPage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.legalPage;
  const homeLabel = getNavigation(locale)[0].label;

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
          </div>
        </div>
      </section>
    </>
  );
}
