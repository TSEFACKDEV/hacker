import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

type Crumb = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
};

export function PageHeader({
  locale,
  eyebrow,
  title,
  lead,
  crumbs,
}: PageHeaderProps) {
  const dict = getDictionary(locale);

  return (
    <div className="page-head">
      <div className="container-page">
        <nav aria-label={dict.ui.breadcrumb}>
          <ol className="breadcrumb">
            {crumbs.map((crumb) => (
              <li key={crumb.label}>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  );
}
