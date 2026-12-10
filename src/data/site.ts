/**
 * Identité et coordonnées de PEKA TRAINING CENTER.
 * Source unique : toute modification ici se répercute sur l'ensemble du site
 * (en-tête, pied de page, contact, données structurées).
 */

export interface PhoneNumber {
  /** Format d'affichage. */
  display: string;
  /** Format international E.164, utilisé pour les liens tel: et WhatsApp. */
  e164: string;
  /** true uniquement si le numéro est confirmé sur WhatsApp. */
  whatsapp: boolean;
}

export interface SocialLink {
  network: "facebook" | "instagram";
  label: string;
  url: string;
  /**
   * true si l'URL est celle du profil officiel (utilisée dans les données structurées `sameAs`).
   * Un lien vers une publication ne doit pas y figurer.
   */
  isProfile: boolean;
}

export const site = {
  name: "PEKA TRAINING CENTER",
  shortName: "PEKA",
  motto: ["Se former", "Sauver", "Servir"] as const,
  tagline: "Centre de formation en santé à Bamako",
  description:
    "PEKA TRAINING CENTER accompagne les apprenants et les professionnels de santé qui souhaitent développer leurs compétences en secourisme, réanimation et prise en charge préhospitalière.",
  address: {
    street: "Baco Djicoroni ACI",
    city: "Bamako",
    country: "Mali",
    countryCode: "ML",
    full: "Baco Djicoroni, ACI, Bamako, Mali",
  },
  email: "pekatrainingcenter@gmail.com",
  phones: [
    { display: "+223 76 72 70 59", e164: "+22376727059", whatsapp: true },
    { display: "+223 65 68 65 35", e164: "+22365686535", whatsapp: false },
    { display: "+223 74 10 28 32", e164: "+22374102832", whatsapp: false },
    { display: "+223 76 51 01 11", e164: "+22376510111", whatsapp: false },
  ] satisfies PhoneNumber[],
  whatsappGroupUrl: "https://chat.whatsapp.com/K7sBzMB8Dgh6mnwWAmViHh",
  socials: [
    {
      network: "facebook",
      label: "Facebook",
      // Lien de partage fourni (publication). À remplacer par l'URL de la page Facebook
      // du centre pour l'ajouter aussi aux données structurées.
      url: "https://www.facebook.com/share/p/1dtaBUfDMK/",
      isProfile: false,
    },
    {
      network: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/pekacentertraining/",
      isProfile: true,
    },
  ] satisfies SocialLink[],
  /** Recherche Google Maps sur l'adresse (aucune coordonnée GPS inventée). */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Baco+Djicoroni+ACI%2C+Bamako%2C+Mali",
  logo: {
    small: "/images/brand/logo-peka-96.webp",
    medium: "/images/brand/logo-peka-192.webp",
    large: "/images/brand/logo-peka-384.webp",
    png: "/images/brand/logo-peka-512.png",
  },
  ogImage: "/images/og-peka-training-center.jpg",
} as const;

/** Premier numéro confirmé sur WhatsApp : destinataire des demandes individuelles. */
export const whatsappContact = site.phones.find((phone) => phone.whatsapp)!;
