import type { Locale, Localized } from "../config";
import { en } from "./en";
import { fr, type Messages } from "./fr";

export type { Messages };

const dictionaries: Localized<Messages> = { fr, en };

/** Textes de l'interface d'une langue (utilisable hors composant : meta, sitemap, schémas). */
export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}
