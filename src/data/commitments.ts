/**
 * Textes de positionnement (présentation et « Pourquoi PEKA »).
 * Uniquement des engagements décrits par le centre : aucune statistique,
 * accréditation ni résultat non fourni.
 */
export type CommitmentIcon = "hand" | "siren" | "graduation-cap" | "shield-check" | "book-open" | "users";

export interface Commitment {
  icon: CommitmentIcon;
  title: string;
  text: string;
}

/** Les quatre axes de la section de présentation. */
export const pillars: Commitment[] = [
  {
    icon: "hand",
    title: "Formation pratique",
    text: "Les gestes se travaillent sur mannequins et en mises en situation, pas seulement en théorie.",
  },
  {
    icon: "book-open",
    title: "Transmission des compétences",
    text: "Des connaissances utiles, expliquées clairement et directement applicables sur le terrain.",
  },
  {
    icon: "siren",
    title: "Préparation aux urgences",
    text: "Des scénarios réalistes pour apprendre à garder la bonne méthode sous pression.",
  },
  {
    icon: "graduation-cap",
    title: "Développement professionnel",
    text: "Un accompagnement des apprenants et des professionnels de santé dans leur progression.",
  },
];

/** Section « Pourquoi choisir PEKA TRAINING CENTER ». */
export const reasons: Commitment[] = [
  {
    icon: "hand",
    title: "Une approche orientée vers la pratique",
    text: "Chaque notion est rattachée à un geste : compressions, ventilation, défibrillation, immobilisation, désobstruction.",
  },
  {
    icon: "siren",
    title: "Des formations centrées sur l'urgence",
    text: "BLS, ACLS, PHTLS et premiers secours : des programmes pensés pour les situations où chaque minute compte.",
  },
  {
    icon: "users",
    title: "Le développement des compétences",
    text: "Des sessions qui favorisent les échanges, les questions et la répétition des gestes.",
  },
  {
    icon: "shield-check",
    title: "Un engagement pour la qualité des soins",
    text: "Contribuer à une meilleure réponse face aux urgences, au service des patients et des communautés.",
  },
];
