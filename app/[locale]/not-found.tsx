import Link from "next/link";
import { locale as localeParam } from "next/root-params";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localePath } from "@/lib/i18n/config";

export default async function NotFound() {
  const current = await localeParam();
  const locale = isLocale(current) ? current : "fr";
  const dict = getDictionary(locale);
  const copy = dict.notFound;

  return (
    <div className="page-head">
      <div className="container-page">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
        <div className="actions mt-3">
          <Link href={localePath(locale, "/")} className="btn btn-primary">
            {copy.home}
          </Link>
          <Link
            href={localePath(locale, "/services")}
            className="btn btn-outline"
          >
            {copy.services}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="btn btn-outline"
          >
            {copy.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}
