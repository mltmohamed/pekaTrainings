/**
 * Adresses localisées des pages.
 * Source unique pour le plan des routes, les liens, le sitemap, les balises hreflang
 * et le sélecteur de langue. Imports relatifs : ce fichier est aussi lu par routes.ts.
 */
import { findTrainingBySlug, trainings, type Training } from "../data/trainings";
import { LOCALES, localeFromPath, localePrefix, type Locale, type Localized } from "./config";

export type PageKey = "home" | "trainings" | "about" | "gallery" | "contact";

/** Segment d'URL de chaque page, par langue ("" = accueil). */
export const pageSegments: Record<PageKey, Localized<string>> = {
  home: { fr: "", en: "" },
  trainings: { fr: "formations", en: "trainings" },
  about: { fr: "a-propos", en: "about" },
  gallery: { fr: "galerie", en: "gallery" },
  contact: { fr: "contact", en: "contact" },
};

function joinPath(locale: Locale, ...segments: string[]): string {
  const path = [localePrefix(locale), ...segments.filter(Boolean)].join("/");
  return path.startsWith("/") ? path : `/${path}`;
}

export function pagePath(page: PageKey, locale: Locale): string {
  return joinPath(locale, pageSegments[page][locale]);
}

export function trainingPath(training: Training, locale: Locale): string {
  return joinPath(locale, pageSegments.trainings[locale], training.slugs[locale]);
}

/** Les adresses d'une page dans toutes les langues (balises hreflang, sitemap). */
export function pageAlternates(page: PageKey): Localized<string> {
  return { fr: pagePath(page, "fr"), en: pagePath(page, "en") };
}

export function trainingAlternates(training: Training): Localized<string> {
  return { fr: trainingPath(training, "fr"), en: trainingPath(training, "en") };
}

/** Toutes les pages indexables, avec leurs adresses par langue. */
export function allPageAlternates(): Localized<string>[] {
  const pages = (Object.keys(pageSegments) as PageKey[]).map(pageAlternates);
  return [...pages, ...trainings.map(trainingAlternates)];
}

/**
 * Équivalent d'une adresse dans une autre langue (sélecteur de langue).
 * Une adresse inconnue renvoie vers l'accueil de la langue demandée.
 */
export function translatePath(pathname: string, target: Locale): string {
  const source = localeFromPath(pathname);
  const normalized = pathname.replace(/\/+$/, "") || "/";

  for (const page of Object.keys(pageSegments) as PageKey[]) {
    if (pagePath(page, source) === normalized) return pagePath(page, target);
  }

  const trainingsRoot = `${pagePath("trainings", source)}/`;
  if (normalized.startsWith(trainingsRoot)) {
    const training = findTrainingBySlug(normalized.slice(trainingsRoot.length), source);
    if (training) return trainingPath(training, target);
  }

  return pagePath("home", target);
}

/** Chemins de toutes les pages, toutes langues confondues (pré-rendu). */
export function allLocalizedPaths(): string[] {
  return allPageAlternates().flatMap((alternates) => LOCALES.map((locale) => alternates[locale]));
}
