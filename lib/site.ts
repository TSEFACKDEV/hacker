import type { Locale } from "@/lib/i18n/config";

export const site = {
  name: "Engager Hacker",
  legalName: "Engager Hacker",
  url: "https://www.engager-hacker.fr",
  /**
   * Adresse interne de réception des demandes.
   * Elle n'est jamais affichée sur le site : le formulaire l'utilise comme
   * destinataire via le service d'envoi sans backend (FormSubmit).
   */
  contactRecipient: "tsefackcalvinklein@gmail.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

const navigation: Record<Locale, NavItem[]> = {
  fr: [
    { label: "Accueil", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Méthode", href: "/methode" },
    { label: "À propos", href: "/a-propos" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  en: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Method", href: "/methode" },
    { label: "About", href: "/a-propos" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
};

const footerServices: Record<Locale, NavItem[]> = {
  fr: [
    { label: "Récupération d'accès", href: "/services#comptes" },
    { label: "Investigation numérique", href: "/services#investigation" },
    { label: "Fraude et traçage", href: "/services#fraude" },
    { label: "Audit de sécurité", href: "/services#audit" },
    { label: "Sécurisation", href: "/services#appareils" },
    { label: "Aide aux victimes", href: "/services#victimes" },
  ],
  en: [
    { label: "Access recovery", href: "/services#comptes" },
    { label: "Digital investigation", href: "/services#investigation" },
    { label: "Fraud and tracing", href: "/services#fraude" },
    { label: "Security audit", href: "/services#audit" },
    { label: "Hardening", href: "/services#appareils" },
    { label: "Victim support", href: "/services#victimes" },
  ],
};

export function getNavigation(locale: Locale): NavItem[] {
  return navigation[locale];
}

export function getFooterServices(locale: Locale): NavItem[] {
  return footerServices[locale];
}
