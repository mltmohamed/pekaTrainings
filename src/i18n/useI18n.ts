import { useLocation } from "react-router";
import { localeFromPath, type Locale } from "./config";
import { getMessages, type Messages } from "./messages";

/**
 * Langue de la page courante (déduite de l'URL) et ses textes.
 * Aucun contexte React nécessaire : l'URL est la seule source de vérité.
 */
export function useI18n(): { locale: Locale; t: Messages } {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  return { locale, t: getMessages(locale) };
}
