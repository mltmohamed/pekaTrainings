/**
 * Catalogue des formations (français et anglais).
 * Pour ajouter une formation : ajouter une entrée ici (et sa photo dans photos.ts).
 * La carte, la page dédiée, le sitemap, le menu et le formulaire se mettent à jour automatiquement.
 *
 * Volontairement absents tant qu'ils ne sont pas communiqués par le centre :
 * durées, tarifs, prérequis, dates de sessions, certifications délivrées.
 */
import type { Locale, Localized } from "../i18n/config";
import { trainingVisuals, type Photo } from "./photos";

/** Couleur repère : celles des pictogrammes du logo, puis deux teintes complémentaires. */
export type TrainingAccent = "red" | "blue" | "green" | "orange" | "teal" | "violet";
export type TrainingIcon = "heart-pulse" | "activity" | "ambulance" | "briefcase-medical" | "hand-helping" | "pill";

/** Libellé identique dans les deux langues (intitulés officiels). */
const same = (value: string): Localized<string> => ({ fr: value, en: value });

export interface Training {
  /** Identifiant stable (clés, formulaire), indépendant de la langue. */
  id: string;
  /** Segment d'URL de la page dédiée, par langue. */
  slugs: Localized<string>;
  acronym: Localized<string>;
  /** Libellé court pour les puces et menus. */
  shortLabel: Localized<string>;
  /** Intitulé (officiel en anglais pour les certifications, traduit pour les métiers). */
  name: Localized<string>;
  /** Description de l'intitulé, affichée sous le nom. */
  subtitle: Localized<string>;
  summary: Localized<string>;
  intro: Localized<string>;
  skills: Localized<string[]>;
  accent: TrainingAccent;
  icon: TrainingIcon;
  photo: Photo;
  seo: Localized<{ title: string; description: string }>;
}

export const trainings: Training[] = [
  {
    id: "bls",
    slugs: { fr: "bls", en: "bls" },
    acronym: same("BLS"),
    shortLabel: same("BLS"),
    name: same("Basic Life Support"),
    subtitle: {
      fr: "Réanimation cardio-pulmonaire et gestes de base",
      en: "Cardiopulmonary resuscitation and basic life-saving skills",
    },
    summary: {
      fr: "Apprentissage des gestes essentiels de réanimation cardio-pulmonaire et de secours de base.",
      en: "Learn the essential skills of cardiopulmonary resuscitation and basic life support.",
    },
    intro: {
      fr: "La formation BLS est consacrée aux gestes fondamentaux qui permettent de maintenir une victime en vie en attendant une prise en charge médicale : reconnaître l'urgence, alerter, réaliser une réanimation cardio-pulmonaire de qualité et utiliser un défibrillateur.",
      en: "The BLS course focuses on the fundamental skills that keep a victim alive until medical care arrives: recognising the emergency, calling for help, performing high-quality cardiopulmonary resuscitation and using a defibrillator.",
    },
    skills: {
      fr: [
        "Reconnaître un arrêt cardio-respiratoire",
        "Réaliser des compressions thoraciques efficaces",
        "Ventiler une victime",
        "Utiliser un défibrillateur automatisé externe (DAE)",
        "Agir face à une obstruction des voies aériennes",
      ],
      en: [
        "Recognise cardiac arrest",
        "Perform effective chest compressions",
        "Provide rescue breaths",
        "Use an automated external defibrillator (AED)",
        "Respond to an airway obstruction",
      ],
    },
    accent: "red",
    icon: "heart-pulse",
    photo: trainingVisuals.bls,
    seo: {
      fr: {
        title: "Formation BLS au Mali — Réanimation cardio-pulmonaire à Bamako",
        description:
          "Formation BLS (Basic Life Support) à Bamako : gestes de réanimation cardio-pulmonaire, défibrillateur et secours de base avec PEKA TRAINING CENTER.",
      },
      en: {
        title: "BLS training in Mali — CPR course in Bamako",
        description:
          "BLS (Basic Life Support) training in Bamako: cardiopulmonary resuscitation, defibrillator use and basic life support with PEKA TRAINING CENTER.",
      },
    },
  },
  {
    id: "acls",
    slugs: { fr: "acls", en: "acls" },
    acronym: same("ACLS"),
    shortLabel: same("ACLS"),
    name: same("Advanced Cardiovascular Life Support"),
    subtitle: {
      fr: "Prise en charge avancée des urgences cardiovasculaires",
      en: "Advanced management of cardiovascular emergencies",
    },
    summary: {
      fr: "Formation à la prise en charge avancée des urgences cardiovasculaires.",
      en: "Training in the advanced management of cardiovascular emergencies.",
    },
    intro: {
      fr: "La formation ACLS prolonge les gestes de base vers la prise en charge avancée des urgences cardiovasculaires : lecture du rythme cardiaque, défibrillation, gestion des voies aériennes et travail coordonné en équipe de réanimation.",
      en: "The ACLS course builds on basic skills towards the advanced management of cardiovascular emergencies: heart rhythm interpretation, defibrillation, airway management and coordinated resuscitation teamwork.",
    },
    skills: {
      fr: [
        "Approfondir la réanimation cardio-pulmonaire",
        "Reconnaître les principaux troubles du rythme",
        "Utiliser un moniteur défibrillateur",
        "Prendre en charge les voies aériennes",
        "Coordonner une équipe de réanimation",
      ],
      en: [
        "Deepen cardiopulmonary resuscitation skills",
        "Recognise the main heart rhythm disorders",
        "Use a monitor-defibrillator",
        "Manage the airway",
        "Lead a resuscitation team",
      ],
    },
    accent: "blue",
    icon: "activity",
    photo: trainingVisuals.acls,
    seo: {
      fr: {
        title: "Formation ACLS au Mali — Urgences cardiovasculaires à Bamako",
        description:
          "Formation ACLS (Advanced Cardiovascular Life Support) à Bamako : prise en charge avancée des urgences cardiovasculaires avec PEKA TRAINING CENTER.",
      },
      en: {
        title: "ACLS training in Mali — Cardiovascular emergencies in Bamako",
        description:
          "ACLS (Advanced Cardiovascular Life Support) training in Bamako: advanced management of cardiovascular emergencies with PEKA TRAINING CENTER.",
      },
    },
  },
  {
    id: "phtls",
    slugs: { fr: "phtls", en: "phtls" },
    acronym: same("PHTLS"),
    shortLabel: same("PHTLS"),
    name: same("Prehospital Trauma Life Support"),
    subtitle: {
      fr: "Prise en charge préhospitalière du traumatisé",
      en: "Prehospital care of trauma patients",
    },
    summary: {
      fr: "Formation à l'évaluation et à la prise en charge préhospitalière des patients traumatisés.",
      en: "Training in the assessment and prehospital care of trauma patients.",
    },
    intro: {
      fr: "La formation PHTLS porte sur l'évaluation et la prise en charge des patients traumatisés avant leur arrivée à l'hôpital : examen structuré de la victime, protection du rachis, immobilisation et préparation au transport.",
      en: "The PHTLS course covers the assessment and care of trauma patients before they reach hospital: structured patient assessment, spinal protection, immobilisation and preparation for transport.",
    },
    skills: {
      fr: [
        "Évaluer une victime traumatisée de façon structurée",
        "Protéger le rachis cervical",
        "Immobiliser une victime sur plan dur",
        "Mettre en place des attelles",
        "Préparer le relevage et le transport",
      ],
      en: [
        "Assess a trauma patient in a structured way",
        "Protect the cervical spine",
        "Immobilise a patient on a spinal board",
        "Apply splints",
        "Prepare the lift and transport",
      ],
    },
    accent: "green",
    icon: "ambulance",
    photo: trainingVisuals.phtls,
    seo: {
      fr: {
        title: "Formation PHTLS au Mali — Prise en charge préhospitalière",
        description:
          "Formation PHTLS (Prehospital Trauma Life Support) à Bamako : évaluation et prise en charge préhospitalière des patients traumatisés avec PEKA TRAINING CENTER.",
      },
      en: {
        title: "PHTLS training in Mali — Prehospital trauma care",
        description:
          "PHTLS (Prehospital Trauma Life Support) training in Bamako: assessment and prehospital care of trauma patients with PEKA TRAINING CENTER.",
      },
    },
  },
  {
    id: "first-aid",
    slugs: { fr: "premiers-secours", en: "first-aid" },
    acronym: same("First Aid"),
    shortLabel: same("First Aid Level 1"),
    name: same("First Aid Level 1"),
    subtitle: {
      fr: "Premiers secours — niveau 1",
      en: "First aid — level 1",
    },
    summary: {
      fr: "Formation aux premiers secours et aux interventions essentielles face aux situations d'urgence.",
      en: "Training in first aid and the essential actions to take in emergency situations.",
    },
    intro: {
      fr: "La formation First Aid Level 1 donne les réflexes essentiels pour agir face aux situations d'urgence du quotidien : protéger, alerter les secours et réaliser les premiers gestes adaptés en attendant leur arrivée.",
      en: "The First Aid Level 1 course teaches the essential reflexes for everyday emergencies: keeping everyone safe, calling the emergency services and giving the right first aid until they arrive.",
    },
    skills: {
      fr: [
        "Protéger, examiner et alerter",
        "Désobstruer les voies aériennes (claques dans le dos, Heimlich)",
        "Placer une victime en position adaptée",
        "Réagir face à un saignement ou un malaise",
        "Transmettre un bilan clair aux secours",
      ],
      en: [
        "Protect, assess and call for help",
        "Clear a blocked airway (back blows, Heimlich manoeuvre)",
        "Place a casualty in the appropriate position",
        "Respond to bleeding or sudden illness",
        "Give a clear handover to the emergency services",
      ],
    },
    accent: "orange",
    icon: "briefcase-medical",
    photo: trainingVisuals.premiersSecours,
    seo: {
      fr: {
        title: "Formation premiers secours à Bamako — First Aid Level 1",
        description:
          "Formation aux premiers secours à Bamako (First Aid Level 1) : gestes essentiels face aux situations d'urgence avec PEKA TRAINING CENTER.",
      },
      en: {
        title: "First aid training in Bamako — First Aid Level 1",
        description:
          "First aid training in Bamako (First Aid Level 1): essential life-saving actions for emergency situations with PEKA TRAINING CENTER.",
      },
    },
  },
  {
    id: "aide-soignant",
    slugs: { fr: "aide-soignant", en: "nursing-assistant" },
    acronym: { fr: "Aide-soignant(e)", en: "Nursing assistant" },
    shortLabel: { fr: "Aide-soignant(e)", en: "Nursing assistant" },
    name: { fr: "Aide-soignant(e)", en: "Nursing assistant" },
    subtitle: {
      fr: "Formation au métier d'aide-soignant(e)",
      en: "Nursing assistant training",
    },
    summary: {
      fr: "PEKA TRAINING CENTER propose une formation au métier d'aide-soignant(e).",
      en: "PEKA TRAINING CENTER offers nursing assistant training.",
    },
    intro: {
      fr: "PEKA TRAINING CENTER propose une formation au métier d'aide-soignant(e). Contactez le centre pour connaître le programme, les conditions d'inscription et les prochaines dates.",
      en: "PEKA TRAINING CENTER offers nursing assistant training. Contact the centre for the syllabus, enrolment requirements and upcoming dates.",
    },
    skills: { fr: [], en: [] },
    accent: "teal",
    icon: "hand-helping",
    photo: trainingVisuals.aideSoignant,
    seo: {
      fr: {
        title: "Formation d'aide-soignant(e) à Bamako",
        description:
          "Formation d'aide-soignant(e) à Bamako avec PEKA TRAINING CENTER : un métier au plus près des patients, à l'hôpital, en clinique, en centre de santé ou à domicile.",
      },
      en: {
        title: "Nursing assistant training in Bamako",
        description:
          "Nursing assistant training in Bamako with PEKA TRAINING CENTER: a career caring for patients in hospitals, clinics, community health centres and at home.",
      },
    },
  },
  {
    id: "delegue-medical",
    slugs: { fr: "delegue-medical", en: "medical-representative" },
    acronym: { fr: "Délégué(e) médical(e)", en: "Medical representative" },
    shortLabel: { fr: "Délégué(e) médical(e)", en: "Medical representative" },
    name: { fr: "Délégué(e) médical(e)", en: "Medical representative" },
    subtitle: {
      fr: "Formation au métier de délégué(e) médical(e)",
      en: "Medical representative training",
    },
    summary: {
      fr: "PEKA TRAINING CENTER propose une formation au métier de délégué(e) médical(e).",
      en: "PEKA TRAINING CENTER offers medical representative training.",
    },
    intro: {
      fr: "PEKA TRAINING CENTER propose une formation au métier de délégué(e) médical(e). Contactez le centre pour connaître le programme, les conditions d'inscription et les prochaines dates.",
      en: "PEKA TRAINING CENTER offers medical representative training. Contact the centre for the syllabus, enrolment requirements and upcoming dates.",
    },
    skills: { fr: [], en: [] },
    accent: "violet",
    icon: "pill",
    photo: trainingVisuals.delegueMedical,
    seo: {
      fr: {
        title: "Formation de délégué(e) médical(e) à Bamako",
        description:
          "Formation de délégué(e) médical(e) à Bamako avec PEKA TRAINING CENTER : un métier qui relie les laboratoires pharmaceutiques et les professionnels de santé.",
      },
      en: {
        title: "Medical representative training in Bamako",
        description:
          "Medical representative training in Bamako with PEKA TRAINING CENTER: a career linking pharmaceutical companies and healthcare professionals.",
      },
    },
  },
];

export function findTraining(id: string | undefined): Training | undefined {
  return trainings.find((training) => training.id === id);
}

export function findTrainingBySlug(slug: string | undefined, locale: Locale): Training | undefined {
  return trainings.find((training) => training.slugs[locale] === slug);
}

/** « Basic Life Support (BLS) », ou le nom seul s'il contient déjà l'acronyme. */
export function trainingDisplayName(training: Training, locale: Locale): string {
  const name = training.name[locale];
  const acronym = training.acronym[locale];
  return name.startsWith(acronym) ? name : `${name} (${acronym})`;
}
