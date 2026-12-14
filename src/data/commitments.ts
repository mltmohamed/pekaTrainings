/**
 * Textes de positionnement (présentation et « Pourquoi PEKA »), en français et en anglais.
 * Uniquement des engagements décrits par le centre : aucune statistique,
 * accréditation ni résultat non fourni.
 */
import type { Localized } from "../i18n/config";

export type CommitmentIcon = "hand" | "siren" | "graduation-cap" | "shield-check" | "book-open" | "users";

export interface Commitment {
  icon: CommitmentIcon;
  title: Localized<string>;
  text: Localized<string>;
}

/** Les quatre axes de la section de présentation. */
export const pillars: Commitment[] = [
  {
    icon: "hand",
    title: { fr: "Formation pratique", en: "Hands-on training" },
    text: {
      fr: "Les gestes se travaillent sur mannequins et en mises en situation, pas seulement en théorie.",
      en: "Skills are practised on manikins and in realistic scenarios, not just in theory.",
    },
  },
  {
    icon: "book-open",
    title: { fr: "Transmission des compétences", en: "Sharing knowledge" },
    text: {
      fr: "Des connaissances utiles, expliquées clairement et directement applicables sur le terrain.",
      en: "Useful knowledge, clearly explained and ready to apply in the field.",
    },
  },
  {
    icon: "siren",
    title: { fr: "Préparation aux urgences", en: "Emergency preparedness" },
    text: {
      fr: "Des scénarios réalistes pour apprendre à garder la bonne méthode sous pression.",
      en: "Realistic scenarios to learn how to follow the right method under pressure.",
    },
  },
  {
    icon: "graduation-cap",
    title: { fr: "Développement professionnel", en: "Professional development" },
    text: {
      fr: "Un accompagnement des apprenants et des professionnels de santé dans leur progression.",
      en: "Support for learners and healthcare professionals as they progress.",
    },
  },
];

/** Section « Pourquoi choisir PEKA TRAINING CENTER ». */
export const reasons: Commitment[] = [
  {
    icon: "hand",
    title: { fr: "Une approche orientée vers la pratique", en: "A practice-focused approach" },
    text: {
      fr: "Chaque notion est rattachée à un geste : compressions, ventilation, défibrillation, immobilisation, désobstruction.",
      en: "Every concept is tied to a skill: compressions, ventilation, defibrillation, immobilisation, airway clearance.",
    },
  },
  {
    icon: "siren",
    title: { fr: "Des formations centrées sur l'urgence", en: "Courses centred on emergencies" },
    text: {
      fr: "BLS, ACLS, PHTLS et premiers secours : des programmes pensés pour les situations où chaque minute compte.",
      en: "BLS, ACLS, PHTLS and first aid: programmes designed for situations where every minute counts.",
    },
  },
  {
    icon: "users",
    title: { fr: "Le développement des compétences", en: "Building skills" },
    text: {
      fr: "Des sessions qui favorisent les échanges, les questions et la répétition des gestes.",
      en: "Sessions that encourage discussion, questions and repeated practice.",
    },
  },
  {
    icon: "shield-check",
    title: { fr: "Un engagement pour la qualité des soins", en: "A commitment to quality care" },
    text: {
      fr: "Contribuer à une meilleure réponse face aux urgences, au service des patients et des communautés.",
      en: "Helping improve emergency response, for the benefit of patients and communities.",
    },
  },
];
