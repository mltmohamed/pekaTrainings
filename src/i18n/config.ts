/**
 * Langues du site.
 * Le français est la langue par défaut (servie à la racine, ex. /formations) ;
 * l'anglais est servi sous le préfixe /en (ex. /en/trainings).
 */
export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

/** Valeur déclinée dans chaque langue du site. */
export type Localized<T> = Record<Locale, T>;

export const localeInfo: Localized<{
  /** Attribut `lang` / `hreflang`. */
  htmlLang: string;
  /** Balise Open Graph `og:locale`. */
  ogLocale: string;
  /** Nom de la langue, écrit dans cette langue (sélecteur). */
  nativeName: string;
  /** Code court affiché dans le sélecteur. */
  shortLabel: string;
  /** Libellé accessible du lien vers cette langue, rédigé dans cette langue. */
  switchLabel: string;
}> = {
  fr: { htmlLang: "fr", ogLocale: "fr_FR", nativeName: "Français", shortLabel: "FR", switchLabel: "Lire le site en français" },
  en: { htmlLang: "en", ogLocale: "en_US", nativeName: "English", shortLabel: "EN", switchLabel: "Read the site in English" },
};

/** Préfixe d'URL d'une langue ("" pour la langue par défaut). */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/** Langue d'une page, déduite de son chemin (/en/… → anglais). */
export function localeFromPath(pathname: string): Locale {
  const firstSegment = pathname.split("/")[1];
  return LOCALES.find((locale) => locale !== DEFAULT_LOCALE && locale === firstSegment) ?? DEFAULT_LOCALE;
}
