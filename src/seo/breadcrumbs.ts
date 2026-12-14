/**
 * Fils d'Ariane localisés, partagés par l'affichage (Breadcrumbs) et les données structurées.
 */
import type { BreadcrumbItem } from "~/components/common/Breadcrumbs";
import type { Locale } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pagePath, type PageKey } from "~/i18n/paths";

/** Accueil › page. Un élément `extra` (ex. une formation) peut être ajouté en fin de chaîne. */
export function pageBreadcrumbs(locale: Locale, page: PageKey, extra?: BreadcrumbItem): BreadcrumbItem[] {
  const { nav } = getMessages(locale);
  const items = [
    { name: nav.home, path: pagePath("home", locale) },
    { name: nav[page], path: pagePath(page, locale) },
  ];
  return extra ? [...items, extra] : items;
}
