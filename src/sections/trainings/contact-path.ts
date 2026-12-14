import type { Training } from "~/data/trainings";
import type { Locale, Localized } from "~/i18n/config";
import { pagePath } from "~/i18n/paths";

/** Paramètre d'URL lu par le formulaire pour présélectionner la formation (?formation=bls, ?training=bls). */
export const TRAINING_QUERY_PARAM: Localized<string> = { fr: "formation", en: "training" };
export const CONTACT_FORM_ANCHOR = "formulaire";

/** Lien vers le formulaire de contact avec la formation présélectionnée. */
export function contactPathFor(training: Training, locale: Locale): string {
  return `${pagePath("contact", locale)}?${TRAINING_QUERY_PARAM[locale]}=${training.slugs[locale]}#${CONTACT_FORM_ANCHOR}`;
}
