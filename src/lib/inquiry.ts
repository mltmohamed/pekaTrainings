/**
 * Mise en forme d'une demande de renseignements issue du formulaire de contact,
 * rédigée dans la langue de la page.
 * Le site étant statique, la demande est transmise par WhatsApp ou par e-mail
 * depuis l'appareil du visiteur (aucune donnée stockée sur le serveur).
 */
import { site } from "~/data/site";
import { findTraining, trainingDisplayName } from "~/data/trainings";
import type { Locale } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { mailtoLink, whatsappLink } from "./contact-links";

export interface Inquiry {
  fullName: string;
  phone: string;
  email: string;
  /** Identifiants des formations choisies (vide si non précisé). */
  trainingIds: string[];
  message: string;
}

export type InquiryChannel = "whatsapp" | "email";

function trainingsLabel(ids: string[], locale: Locale): string {
  const names = ids
    .map((id) => findTraining(id))
    .filter((training) => training !== undefined)
    .map((training) => trainingDisplayName(training, locale));
  return names.length > 0 ? names.join(", ") : getMessages(locale).inquiry.unspecified;
}

export function formatInquiry(inquiry: Inquiry, locale: Locale): string {
  const text = getMessages(locale).inquiry;
  const field = (label: string, value: string) => `${label}${text.separator}${value}`;
  const trainingLabel = inquiry.trainingIds.length > 1 ? text.trainingMany : text.trainingOne;

  const lines = [
    text.greeting(site.name),
    "",
    text.intro,
    "",
    field(text.fullName, inquiry.fullName),
    field(text.phone, inquiry.phone),
    inquiry.email ? field(text.email, inquiry.email) : null,
    field(trainingLabel, trainingsLabel(inquiry.trainingIds, locale)),
  ];
  if (inquiry.message) lines.push("", `${text.message}${text.separator.trimEnd()}`, inquiry.message);
  return lines.filter((line) => line !== null).join("\n");
}

/** Lien qui ouvre WhatsApp ou la messagerie avec la demande déjà rédigée. */
export function inquiryLink(inquiry: Inquiry, channel: InquiryChannel, locale: Locale): string {
  const body = formatInquiry(inquiry, locale);
  if (channel === "whatsapp") return whatsappLink(body);
  const text = getMessages(locale).inquiry;
  return mailtoLink(text.subject(trainingsLabel(inquiry.trainingIds, locale)), body);
}
