/**
 * Catalogue des formations.
 * Pour ajouter une formation : ajouter une entrée ici (et sa photo dans photos.ts).
 * La carte, la page dédiée, le sitemap, le menu et le formulaire se mettent à jour automatiquement.
 *
 * Volontairement absents tant qu'ils ne sont pas communiqués par le centre :
 * durées, tarifs, prérequis, dates de sessions, certifications délivrées.
 */
import { trainingVisuals, type Photo } from "./photos";

/** Couleur repère issue des pictogrammes du logo. */
export type TrainingAccent = "red" | "blue" | "green" | "orange";
export type TrainingIcon = "heart-pulse" | "activity" | "ambulance" | "briefcase-medical";

export interface Training {
  slug: string;
  acronym: string;
  /** Libellé court pour les puces et menus. */
  shortLabel: string;
  name: string;
  /** Intitulé français, utile pour le référencement. */
  frenchName: string;
  summary: string;
  intro: string;
  skills: string[];
  accent: TrainingAccent;
  icon: TrainingIcon;
  photo: Photo;
  seo: { title: string; description: string };
}

export const trainings: Training[] = [
  {
    slug: "bls",
    acronym: "BLS",
    shortLabel: "BLS",
    name: "Basic Life Support",
    frenchName: "Réanimation cardio-pulmonaire et gestes de base",
    summary:
      "Apprentissage des gestes essentiels de réanimation cardio-pulmonaire et de secours de base.",
    intro:
      "La formation BLS est consacrée aux gestes fondamentaux qui permettent de maintenir une victime en vie en attendant une prise en charge médicale : reconnaître l'urgence, alerter, réaliser une réanimation cardio-pulmonaire de qualité et utiliser un défibrillateur.",
    skills: [
      "Reconnaître un arrêt cardio-respiratoire",
      "Réaliser des compressions thoraciques efficaces",
      "Ventiler une victime",
      "Utiliser un défibrillateur automatisé externe (DAE)",
      "Agir face à une obstruction des voies aériennes",
    ],
    accent: "red",
    icon: "heart-pulse",
    photo: trainingVisuals.bls,
    seo: {
      title: "Formation BLS au Mali — Réanimation cardio-pulmonaire à Bamako",
      description:
        "Formation BLS (Basic Life Support) à Bamako : gestes de réanimation cardio-pulmonaire, défibrillateur et secours de base avec PEKA TRAINING CENTER.",
    },
  },
  {
    slug: "acls",
    acronym: "ACLS",
    shortLabel: "ACLS",
    name: "Advanced Cardiovascular Life Support",
    frenchName: "Prise en charge avancée des urgences cardiovasculaires",
    summary: "Formation à la prise en charge avancée des urgences cardiovasculaires.",
    intro:
      "La formation ACLS prolonge les gestes de base vers la prise en charge avancée des urgences cardiovasculaires : lecture du rythme cardiaque, défibrillation, gestion des voies aériennes et travail coordonné en équipe de réanimation.",
    skills: [
      "Approfondir la réanimation cardio-pulmonaire",
      "Reconnaître les principaux troubles du rythme",
      "Utiliser un moniteur défibrillateur",
      "Prendre en charge les voies aériennes",
      "Coordonner une équipe de réanimation",
    ],
    accent: "blue",
    icon: "activity",
    photo: trainingVisuals.acls,
    seo: {
      title: "Formation ACLS au Mali — Urgences cardiovasculaires à Bamako",
      description:
        "Formation ACLS (Advanced Cardiovascular Life Support) à Bamako : prise en charge avancée des urgences cardiovasculaires avec PEKA TRAINING CENTER.",
    },
  },
  {
    slug: "phtls",
    acronym: "PHTLS",
    shortLabel: "PHTLS",
    name: "Prehospital Trauma Life Support",
    frenchName: "Prise en charge préhospitalière du traumatisé",
    summary:
      "Formation à l'évaluation et à la prise en charge préhospitalière des patients traumatisés.",
    intro:
      "La formation PHTLS porte sur l'évaluation et la prise en charge des patients traumatisés avant leur arrivée à l'hôpital : examen structuré de la victime, protection du rachis, immobilisation et préparation au transport.",
    skills: [
      "Évaluer une victime traumatisée de façon structurée",
      "Protéger le rachis cervical",
      "Immobiliser une victime sur plan dur",
      "Mettre en place des attelles",
      "Préparer le relevage et le transport",
    ],
    accent: "green",
    icon: "ambulance",
    photo: trainingVisuals.phtls,
    seo: {
      title: "Formation PHTLS au Mali — Prise en charge préhospitalière",
      description:
        "Formation PHTLS (Prehospital Trauma Life Support) à Bamako : évaluation et prise en charge préhospitalière des patients traumatisés avec PEKA TRAINING CENTER.",
    },
  },
  {
    slug: "premiers-secours",
    acronym: "First Aid",
    shortLabel: "First Aid Level 1",
    name: "First Aid Level 1",
    frenchName: "Premiers secours — niveau 1",
    summary:
      "Formation aux premiers secours et aux interventions essentielles face aux situations d'urgence.",
    intro:
      "La formation First Aid Level 1 donne les réflexes essentiels pour agir face aux situations d'urgence du quotidien : protéger, alerter les secours et réaliser les premiers gestes adaptés en attendant leur arrivée.",
    skills: [
      "Protéger, examiner et alerter",
      "Désobstruer les voies aériennes (claques dans le dos, Heimlich)",
      "Placer une victime en position adaptée",
      "Réagir face à un saignement ou un malaise",
      "Transmettre un bilan clair aux secours",
    ],
    accent: "orange",
    icon: "briefcase-medical",
    photo: trainingVisuals.premiersSecours,
    seo: {
      title: "Formation premiers secours à Bamako — First Aid Level 1",
      description:
        "Formation aux premiers secours à Bamako (First Aid Level 1) : gestes essentiels face aux situations d'urgence avec PEKA TRAINING CENTER.",
    },
  },
];

export function findTraining(slug: string | undefined): Training | undefined {
  return trainings.find((training) => training.slug === slug);
}

/** « Basic Life Support (BLS) », ou le nom seul s'il contient déjà l'acronyme. */
export function trainingDisplayName(training: Training): string {
  return training.name.startsWith(training.acronym)
    ? training.name
    : `${training.name} (${training.acronym})`;
}

export function trainingPath(training: Training): string {
  return `/formations/${training.slug}`;
}
