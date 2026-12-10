import type { Training } from "~/data/trainings";

/** Paramètre d'URL lu par le formulaire pour présélectionner la formation. */
export const TRAINING_QUERY_PARAM = "formation";
export const CONTACT_FORM_ANCHOR = "formulaire";

/** Lien vers le formulaire de contact avec la formation présélectionnée. */
export function contactPathFor(training: Training): string {
  return `/contact?${TRAINING_QUERY_PARAM}=${training.slug}#${CONTACT_FORM_ANCHOR}`;
}
