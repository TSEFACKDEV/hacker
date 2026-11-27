import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

const valueIcons: IconName[] = ["lock", "file", "check", "users"];

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.methodPage.metaTitle,
    description: dict.methodPage.metaDescription,
    path: "/methode",
    image: "/images/bureau.jpg",
  });
}

export default async function MethodePage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.methodPage;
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
            <span className="eyebrow">{copy.intro.eyebrow}</span>
            <h2>{copy.intro.title}</h2>
            <p className="lead">{copy.intro.lead}</p>
            {copy.intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <figure className="figure-block">
            <Image
              src="/images/bureau.jpg"
              alt={copy.intro.imageAlt}
              width={1600}
              height={1067}
              priority
              sizes="(min-width: 900px) 400px, 100vw"
            />
            <figcaption>{copy.intro.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.steps.eyebrow}
            title={copy.steps.title}
          >
            {copy.steps.lead}
          </SectionHeading>

          <div className="grid grid--3">
            {copy.steps.items.map((step) => (
              <article className="card" key={step.number}>
                <span className="card-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{copy.values.eyebrow}</span>
            <h2>{copy.values.title}</h2>
            <p className="lead">{copy.values.lead}</p>
          </div>
          <div className="grid grid--2">
            {copy.values.items.map((value, index) => (
              <div className="value-item" key={value.title}>
                <h3 className="flex items-center gap-2">
                  <Icon
                    name={valueIcons[index] ?? "check"}
                    className="h-[18px] w-[18px] text-accent"
                  />
                  {value.title}
                </h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.delays.eyebrow}
            title={copy.delays.title}
          >
            {copy.delays.lead}
          </SectionHeading>

          <div className="table-wrap">
            <table className="table-base">
              <caption>{copy.delays.caption}</caption>
              <thead>
                <tr>
                  {copy.delays.headers.map((header) => (
                    <th scope="col" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.delays.rows.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong>{row[0]}</strong>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid--2 mt-4">
            <div className="notice">
              <span className="notice-title">{copy.delays.fasterTitle}</span>
              <p>{copy.delays.fasterText}</p>
            </div>
            <div className="notice">
              <span className="notice-title">{copy.delays.slowerTitle}</span>
              <p>{copy.delays.slowerText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid--sidebar">
          <figure className="figure-block">
            <Image
              src="/images/rapport.jpg"
              alt={copy.framework.imageAlt}
              width={1200}
              height={800}
              sizes="(min-width: 900px) 400px, 100vw"
            />
            <figcaption>{copy.framework.caption}</figcaption>
          </figure>
          <div>
            <span className="eyebrow">{copy.framework.eyebrow}</span>
            <h2>{copy.framework.title}</h2>
            <p>{copy.framework.text}</p>
            <CheckList className="mt-3" items={copy.framework.items} />
            <div className="notice mt-3">
              <span className="notice-title">
                {copy.framework.noticeTitle}
              </span>
              <p>
                {copy.framework.noticeText.split(copy.framework.faqLink)[0]}
                <Link href={localePath(locale, "/faq")}>
                  {copy.framework.faqLink}
                </Link>
                {copy.framework.noticeText.split(copy.framework.faqLink)[1]}
              </p>
            </div>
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
              href: localePath(locale, "/faq"),
            }}
          />
        </div>
      </section>
    </>
  );
}
