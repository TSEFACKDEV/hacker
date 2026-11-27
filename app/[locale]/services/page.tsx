import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { Illustration } from "@/components/Illustration";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { getServices } from "@/lib/services";
import { getNavigation } from "@/lib/site";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.servicesPage.metaTitle,
    description: dict.servicesPage.metaDescription,
    path: "/services",
    image: "/images/baies.jpg",
  });
}

export default async function ServicesPage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const copy = dict.servicesPage;
  const services = getServices(locale);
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
            <h2 className="mt-0">{copy.introTitle}</h2>
            <p>{copy.introText}</p>
            <div className="notice mt-3">
              <span className="notice-title">{copy.noticeTitle}</span>
              <p>{copy.noticeText}</p>
            </div>
          </div>
          <figure className="illustration-block">
            <Illustration
              variant="shield"
              className="w-full h-auto"
              title={copy.illustrationAlt}
            />
          </figure>
        </div>
      </section>

      <section className="section section-soft section-tight">
        <div className="container-page">
          <div className="grid grid--3">
            {services.map((service) => (
              <article className="service-summary" key={service.id}>
                <span className="card-icon">
                  <Icon name={service.icon} />
                </span>
                <h2>{service.title}</h2>
                <p className="muted">{service.subtitle}</p>
                <p>{service.short}</p>
                <a href={`#${service.id}`} className="service-summary-link">
                  {copy.detailLabel}
                  <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page">
          {services.map((service) => (
            <article className="service-block" id={service.id} key={service.id}>
              <div className="service-head">
                <span className="card-icon">
                  <Icon name={service.icon} />
                </span>
                <div>
                  <h2>{service.title}</h2>
                  <p className="muted">{service.subtitle}</p>
                </div>
              </div>
              <div className="service-body">
                <div>
                  <p>{service.intro}</p>
                  {service.sections.map((section) => (
                    <div key={section.title}>
                      <h3>{section.title}</h3>
                      {section.text ? <p>{section.text}</p> : null}
                      {section.bullets ? (
                        <ul>
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
                <aside className="service-aside">
                  <h3>{copy.asideTitle}</h3>
                  <ul>
                    {service.aside.map((item) => (
                      <li key={item.label}>
                        <strong>{item.label} :</strong> {item.value}
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
              <div className="service-meta">
                <span>
                  <Icon name="clock" />
                  {service.meta.delay}
                </span>
                <span>
                  <Icon name={service.meta.noteIcon ?? "check"} />
                  {service.meta.note}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-soft section-tight">
        <div className="container-page">
          <CtaBand
            title={copy.ctaTitle}
            text={copy.ctaText}
            primary={{
              label: copy.ctaPrimary,
              href: localePath(locale, "/contact"),
            }}
            secondary={{
              label: copy.ctaSecondary,
              href: localePath(locale, "/faq"),
            }}
          />
        </div>
      </section>
    </>
  );
}
