import type { Metadata } from "next";
import Link from "next/link";
import { CheckList } from "@/components/CheckList";
import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { Illustration } from "@/components/Illustration";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { getNavigation, site } from "@/lib/site";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.contactPage.metaTitle,
    description: dict.contactPage.metaDescription,
    path: "/contact",
  });
}

export default async function ContactPage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.contactPage;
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
        <div className="container-page contact-layout">
          <div id="formulaire">
            <h2 className="mt-0">{copy.formTitle}</h2>
            <p className="small">
              {copy.formIntro.split(copy.privacyLink)[0]}
              <Link href={localePath(locale, "/confidentialite")}>
                {copy.privacyLink}
              </Link>
              {copy.formIntro.split(copy.privacyLink)[1]}
            </p>

            <ContactForm
              recipient={site.contactRecipient}
              locale={locale}
              copy={dict.form}
              privacyLabel={dict.ui.privacy}
            />

            <div className="notice mt-3">
              <span className="notice-title">{copy.emergencyTitle}</span>
              <p>{copy.emergencyText}</p>
            </div>
          </div>

          <aside className="contact-aside">
            <figure className="illustration-block">
              <Illustration
                variant="contact"
                className="w-full h-auto"
                title={copy.illustrationAlt}
              />
            </figure>

            <div className="info-panel">
              <h2>{copy.channelTitle}</h2>
              <p className="mb-0">{copy.channelText}</p>
            </div>

            <div className="info-panel">
              <h2>{copy.fasterTitle}</h2>
              <CheckList items={copy.fasterItems} />
            </div>

            <div className="notice">
              <span className="notice-title">{copy.delayTitle}</span>
              <p>{copy.delayText}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{copy.avoid.eyebrow}</span>
            <h2>{copy.avoid.title}</h2>
            <p className="lead">{copy.avoid.lead}</p>
          </div>
          <ul className="check-list">
            {copy.avoid.items.map((item) => (
              <li key={item.strong}>
                <Icon name="alert" />
                <strong>{item.strong}</strong>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container-page">
          <CtaBand
            title={copy.cta.title}
            text={copy.cta.text}
            primary={{
              label: copy.cta.primary,
              href: localePath(locale, "/methode"),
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
