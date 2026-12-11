/**
 * Mise en forme d'une demande de renseignements issue du formulaire de contact.
 * Le site étant statique, la demande est transmise par WhatsApp ou par e-mail
 * depuis l'appareil du visiteur (aucune donnée stockée sur le serveur).
 */
import { site } from "~/data/site";
import { findTraining, trainingDisplayName } from "~/data/trainings";
import { mailtoLink, whatsappLink } from "./contact-links";

export interface Inquiry {
  fullName: string;
  phone: string;
  email: string;
  /** Slugs des formations choisies (vide si non précisé). */
  trainingSlugs: string[];
  message: string;
}

export type InquiryChannel = "whatsapp" | "email";

function trainingsLabel(slugs: string[]): string {
  const names = slugs
    .map((slug) => findTraining(slug))
    .filter((training) => training !== undefined)
    .map(trainingDisplayName);
  return names.length > 0 ? names.join(", ") : "Non précisée";
}

export function formatInquiry(inquiry: Inquiry): string {
  const lines = [
    `Bonjour ${site.name},`,
    "",
    "Je souhaite obtenir des renseignements sur vos formations.",
    "",
    `Nom complet : ${inquiry.fullName}`,
    `Téléphone : ${inquiry.phone}`,
    inquiry.email ? `E-mail : ${inquiry.email}` : null,
    `${inquiry.trainingSlugs.length > 1 ? "Formations souhaitées" : "Formation souhaitée"} : ${trainingsLabel(inquiry.trainingSlugs)}`,
  ];
  if (inquiry.message) lines.push("", "Message :", inquiry.message);
  return lines.filter((line) => line !== null).join("\n");
}

/** Lien qui ouvre WhatsApp ou la messagerie avec la demande déjà rédigée. */
export function inquiryLink(inquiry: Inquiry, channel: InquiryChannel): string {
  const body = formatInquiry(inquiry);
  if (channel === "whatsapp") return whatsappLink(body);
  const subject = `Demande d'informations — ${trainingsLabel(inquiry.trainingSlugs)}`;
  return mailtoLink(subject, body);
}
