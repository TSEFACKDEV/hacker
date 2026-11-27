import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckList } from "@/components/CheckList";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/metadata";
import { getHomeServices } from "@/lib/services";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale: isLocale(locale) ? locale : "fr",
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    path: "/",
    image: "/images/analyste.jpg",
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageParams) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dict = getDictionary(locale);
  const services = getHomeServices(locale);
  const home = dict.home;

  return (
    <>
      <section className="hero">
        <div className="container-page hero-grid">
          <div>
            <span className="eyebrow">{home.hero.eyebrow}</span>
            <h1>{home.hero.title}</h1>
            <p className="hero-lead">{home.hero.lead}</p>
            <div className="actions">
              <Link
                href={localePath(locale, "/contact")}
                className="btn btn-primary"
              >
                {home.hero.primary}
              </Link>
              <Link
                href={localePath(locale, "/services")}
                className="btn btn-outline"
              >
                {home.hero.secondary}
              </Link>
            </div>
            <p className="hero-note">
              <Icon name="check" />
              <span>{home.hero.note}</span>
            </p>
          </div>
          <figure className="hero-figure">
            <Image
              src="/images/analyste.jpg"
              alt={home.hero.imageAlt}
              width={1400}
              height={933}
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
            />
            <figcaption>{home.hero.caption}</figcaption>
          </figure>
        </div>
      </section>

      <div className="container-page">
        <div className="facts">
          {home.facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <span className="fact-value">{fact.value}</span>
              <span className="fact-label">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section section-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow={home.services.eyebrow}
            title={home.services.title}
          >
            {home.services.lead}
          </SectionHeading>

          <div className="grid grid--3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                locale={locale}
                moreLabel={dict.ui.more}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container-page">
          <div className="grid grid--sidebar">
            <div>
              <span className="eyebrow">{home.urgency.eyebrow}</span>
              <h2>{home.urgency.title}</h2>
              <p>{home.urgency.text}</p>
              <div className="actions mt-3">
                <Link
                  href={localePath(locale, "/contact")}
                  className="btn btn-light"
                >
                  {home.urgency.primary}
                </Link>
                <Link
                  href={localePath(locale, "/methode")}
                  className="btn btn-ghost-light"
                >
                  {home.urgency.secondary}
                </Link>
              </div>
              <p className="small mt-3">{home.urgency.note}</p>
            </div>
            <CheckList
              items={home.urgency.items.map((item) => (
                <>
                  <strong className="text-white">{item.strong}</strong>
                  {item.text}
                </>
              ))}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow={home.method.eyebrow}
            title={home.method.title}
          >
            {home.method.lead}
          </SectionHeading>

          <ol className="steps">
            {home.method.steps.map((step) => (
              <li key={step.index}>
                <span className="step-index">{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="actions mt-4">
            <Link
              href={localePath(locale, "/methode")}
              className="btn btn-outline"
            >
              {home.method.button}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{home.commitments.eyebrow}</span>
            <h2>{home.commitments.title}</h2>
            <p className="lead">{home.commitments.lead}</p>
            <CheckList
              className="mt-3"
              items={home.commitments.items.map((item) => (
                <>
                  <strong>{item.strong}</strong>
                  {item.text}
                </>
              ))}
            />
          </div>
          <figure className="figure-block">
            <Image
              src="/images/collaboration.jpg"
              alt={home.commitments.imageAlt}
              width={1400}
              height={933}
              sizes="(min-width: 900px) 400px, 100vw"
            />
            <figcaption>{home.commitments.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{home.situations.eyebrow}</span>
            <h2>{home.situations.title}</h2>
            <p>{home.situations.text}</p>
            <div className="notice mt-3">
              <span className="notice-title">
                {home.situations.noticeTitle}
              </span>
              <p>{home.situations.noticeText}</p>
            </div>
          </div>
          <ul className="situation-list">
            {home.situations.items.map((situation) => (
              <li key={situation.label}>
                <Link href={localePath(locale, situation.href)}>
                  {situation.label}
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.title}
          >
            {home.testimonials.lead}
          </SectionHeading>
          <div className="quotes">
            {home.testimonials.items.map((testimonial) => (
              <figure className="quote" key={testimonial.author}>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.author}</strong>
                  {testimonial.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-page grid grid--sidebar">
          <div>
            <span className="eyebrow">{home.faq.eyebrow}</span>
            <h2>{home.faq.title}</h2>
            <p>{home.faq.text}</p>
            <div className="actions mt-3">
              <Link
                href={localePath(locale, "/faq")}
                className="btn btn-outline"
              >
                {home.faq.button}
              </Link>
            </div>
          </div>
          <FaqList items={home.faq.items} />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <CtaBand
            title={home.cta.title}
            text={home.cta.text}
            primary={{
              label: home.cta.primary,
              href: localePath(locale, "/contact"),
            }}
            secondary={{
              label: home.cta.secondary,
              href: localePath(locale, "/methode"),
            }}
          />
        </div>
      </section>
    </>
  );
}
