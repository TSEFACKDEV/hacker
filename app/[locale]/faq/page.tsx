import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList, type FaqItem } from "@/components/FaqList";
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
    title: dict.faqPage.metaTitle,
    description: dict.faqPage.metaDescription,
    path: "/faq",
  });
}

export default async function FaqPage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.faqPage;
  const homeLabel = getNavigation(locale)[0].label;

  const groups = copy.groups.map((group) => ({
    title: group.title,
    items: group.items.map<FaqItem>((item) => ({
      question: item.question,
      answer: item.answer,
    })),
  }));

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
        lead={copy.lead}
      />

      <section className="section">
        <div className="container-page container-narrow">
          {groups.map((group, index) => (
            <div key={group.title}>
              <h2 className={index === 0 ? undefined : "mt-4"}>
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </div>
          ))}

          <div className="notice mt-4">
            <span className="notice-title">{copy.noticeTitle}</span>
            <p>
              {copy.noticeText.split(copy.noticeFormLink)[0]}
              <Link href={localePath(locale, "/contact")}>
                {copy.noticeFormLink}
              </Link>
              {copy.noticeText.split(copy.noticeFormLink)[1]}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft section-tight">
        <div className="container-page">
          <CtaBand
            title={copy.cta.title}
            text={copy.cta.text}
            primary={{
              label: copy.cta.primary,
              href: localePath(locale, "/contact"),
            }}
            secondary={{
              label: copy.cta.secondary,
              href: localePath(locale, "/services"),
            }}
          />
        </div>
      </section>
    </>
  );
}
