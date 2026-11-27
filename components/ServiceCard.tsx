import Link from "next/link";
import { Icon } from "@/components/Icon";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Service } from "@/lib/services";

type ServiceCardProps = {
  service: Service;
  locale: Locale;
  moreLabel: string;
};

export function ServiceCard({ service, locale, moreLabel }: ServiceCardProps) {
  return (
    <article className="card flex flex-col">
      <span className="card-icon">
        <Icon name={service.icon} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <Link
        href={localePath(locale, `/services#${service.id}`)}
        className="link-arrow mt-4 self-start"
      >
        {moreLabel}
        <Icon name="arrow" className="h-[15px] w-[15px]" />
      </Link>
    </article>
  );
}
