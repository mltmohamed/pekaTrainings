/** Construction des liens d'action (appel, e-mail, WhatsApp). */
import { site, whatsappContact, type PhoneNumber } from "~/data/site";

export function telLink(phone: PhoneNumber): string {
  return `tel:${phone.e164}`;
}

export function whatsappLink(message?: string, phone: PhoneNumber = whatsappContact): string {
  const number = phone.e164.replace("+", "");
  return message ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : `https://wa.me/${number}`;
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}

export function trainingInquiryMessage(trainingName: string): string {
  return `Bonjour PEKA TRAINING CENTER, je souhaite avoir des informations sur la formation ${trainingName}.`;
}
