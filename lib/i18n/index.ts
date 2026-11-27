import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/en";
import { fr, type Dictionary } from "@/lib/i18n/fr";

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}

export type { Dictionary };
