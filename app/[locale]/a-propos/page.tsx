import type { Metadata } from "next";
import Image from "next/image";
import { CheckList } from "@/components/CheckList";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { getNavigation } from "@/lib/site";
import type { IconName } from "@/lib/services";

type PageParams = { params: Promise<{ locale: string }> };

const approachIcons: IconName[] = ["shield", "lock", "book"];

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.aboutPage.metaTitle,
    description: dict.aboutPage.metaDescription,
    path: "/a-propos",
    image: "/images/baies.jpg",
  });
}

export default async function AProposPage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.aboutPage;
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
        lead={copy.lead}
      />

      <section className="section">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{copy.mission.eyebrow}</span>
            <h2>{copy.mission.title}</h2>
            <p className="lead">{copy.mission.lead}</p>
            {copy.mission.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <figure className="figure-block">
            <Image
              src="/images/baies.jpg"
              alt={copy.mission.imageAlt}
              width={1400}
              height={933}
              priority
              sizes="(min-width: 900px) 400px, 100vw"
            />
            <figcaption>{copy.mission.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.approach.eyebrow}
            title={copy.approach.title}
          />
          <div className="grid grid--3">
            {copy.approach.items.map((item, index) => (
              <article className="card" key={item.title}>
                <span className="card-icon">
                  <Icon name={approachIcons[index] ?? "shield"} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.organisation.eyebrow}
            title={copy.organisation.title}
          >
            {copy.organisation.lead}
          </SectionHeading>

          <div className="grid grid--3">
            {copy.organisation.poles.map((pole) => (
              <article className="card card-topline" key={pole.title}>
                <h3>{pole.title}</h3>
                <p>{pole.text}</p>
                <CheckList className="mt-3" items={pole.items} />
              </article>
            ))}
          </div>

          <div className="notice mt-4">
            <span className="notice-title">
              {copy.organisation.noticeTitle}
            </span>
            <p>{copy.organisation.noticeText}</p>
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.values.eyebrow}
            title={copy.values.title}
          />
          <div className="grid grid--4">
            {copy.values.items.map((value) => (
              <div key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{copy.ethics.eyebrow}</span>
            <h2>{copy.ethics.title}</h2>
            <p>{copy.ethics.text}</p>
            <CheckList
              className="mt-3"
              items={copy.ethics.items.map((item) => (
                <>
                  <strong>{item.strong}</strong>
                  {item.text}
                </>
              ))}
            />
          </div>
          <figure className="figure-block">
            <Image
              src="/images/messagerie.jpg"
              alt={copy.ethics.imageAlt}
              width={1200}
              height={800}
              sizes="(min-width: 900px) 400px, 100vw"
            />
            <figcaption>{copy.ethics.caption}</figcaption>
          </figure>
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
              href: localePath(locale, "/methode"),
            }}
          />
        </div>
      </section>
    </>
  );
}
