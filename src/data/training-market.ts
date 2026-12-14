/**
 * Importance de chaque formation et valeur sur le marché du travail.
 * Règles : aucune promesse d'embauche ni de salaire, aucune certification
 * non confirmée par le centre ; tout chiffre renvoie à sa source.
 */
import type { Localized } from "../i18n/config";

export interface TrainingMarket {
  /** Pourquoi la compétence compte. */
  importance: Localized<string>;
  /** Où et comment elle est recherchée. */
  demand: Localized<string[]>;
  source?: { label: string; url: Localized<string> };
}

const sameUrl = (url: string): Localized<string> => ({ fr: url, en: url });

export const trainingMarket: Record<string, TrainingMarket> = {
  bls: {
    importance: {
      fr: "Face à un arrêt cardiaque, les premières minutes sont décisives. Selon l'American Heart Association, une réanimation cardio-pulmonaire immédiate peut doubler, voire tripler, les chances de survie.",
      en: "In cardiac arrest, the first minutes are decisive. According to the American Heart Association, immediate CPR can double or even triple the chances of survival.",
    },
    demand: {
      fr: [
        "Une compétence de base attendue des soignants, au service des urgences comme en hospitalisation",
        "Demandée dans des offres d'emploi d'organisations internationales et de services de soins",
        "La porte d'entrée vers la formation ACLS",
      ],
      en: [
        "A core skill expected of healthcare workers, in emergency rooms and on wards alike",
        "Requested in job offers from international organisations and care services",
        "The stepping stone to ACLS training",
      ],
    },
    source: { label: "American Heart Association", url: sameUrl("https://cpr.heart.org/en/resources/what-is-cpr") },
  },
  acls: {
    importance: {
      fr: "Les maladies cardiovasculaires sont la première cause de décès dans le monde, et plus des trois quarts de ces décès surviennent dans les pays à revenu faible ou intermédiaire (OMS).",
      en: "Cardiovascular diseases are the leading cause of death worldwide, and more than three quarters of these deaths occur in low- and middle-income countries (WHO).",
    },
    demand: {
      fr: [
        "Un atout pour les urgences, la réanimation, l'anesthésie et la cardiologie",
        "Demandée ou fortement appréciée dans certaines offres en soins critiques, y compris auprès d'organisations internationales",
        "Une valeur ajoutée pour prendre des responsabilités dans une équipe de réanimation",
      ],
      en: [
        "An asset in emergency, intensive care, anaesthesia and cardiology settings",
        "Required or strongly preferred in some critical care job offers, including with international organisations",
        "Added value for taking on responsibility within a resuscitation team",
      ],
    },
    source: {
      label: "OMS / WHO",
      url: sameUrl("https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)"),
    },
  },
  phtls: {
    importance: {
      fr: "Les accidents de la route sont la première cause de décès des 5 à 29 ans, et l'Afrique présente les taux de mortalité routière les plus élevés (OMS). Les gestes faits avant l'hôpital comptent.",
      en: "Road traffic injuries are the leading cause of death for people aged 5 to 29, and Africa has the highest road death rates (WHO). What is done before reaching hospital matters.",
    },
    demand: {
      fr: [
        "Utile aux ambulanciers, secouristes et soignants des services d'urgence",
        "Un atout pour les équipes de transport sanitaire et de secours qui interviennent sur le terrain",
        "Une spécialisation qui distingue un profil en prise en charge des polytraumatisés",
      ],
      en: [
        "Relevant to ambulance crews, rescuers and emergency department staff",
        "An asset for medical transport and rescue teams working in the field",
        "A specialisation that sets a profile apart in polytrauma care",
      ],
    },
    source: { label: "OMS / WHO", url: sameUrl("https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries") },
  },
  "first-aid": {
    importance: {
      fr: "Un accident ou un malaise peut survenir partout. Savoir protéger, alerter et agir avant l'arrivée des secours peut limiter l'aggravation et sauver une vie.",
      en: "An accident or sudden illness can happen anywhere. Knowing how to protect, call for help and act before help arrives can prevent things getting worse and save a life.",
    },
    demand: {
      fr: [
        "Appréciée des entreprises pour désigner des secouristes parmi leur personnel",
        "Utile dans les écoles, le transport, la sécurité, le BTP et les associations",
        "Un plus sur un CV, même hors des métiers de la santé",
      ],
      en: [
        "Valued by companies for appointing first aiders among their staff",
        "Useful in schools, transport, security, construction and community organisations",
        "A plus on a CV, even outside healthcare",
      ],
    },
  },
  "aide-soignant": {
    importance: {
      fr: "L'aide-soignant(e) accompagne les patients au quotidien et épaule les infirmiers. L'OMS prévoit un déficit d'environ 11 millions de professionnels de santé d'ici 2030, surtout dans les pays à revenu faible ou intermédiaire.",
      en: "Nursing assistants support patients day to day and work alongside nurses. WHO projects a shortfall of about 11 million health workers by 2030, mostly in low- and lower-middle-income countries.",
    },
    demand: {
      fr: [
        "Hôpitaux, cliniques et cabinets médicaux",
        "Centres de santé communautaires et ONG",
        "Soins et accompagnement à domicile",
      ],
      en: ["Hospitals, clinics and medical practices", "Community health centres and NGOs", "Home care and support"],
    },
    source: { label: "OMS / WHO", url: sameUrl("https://www.who.int/teams/health-workforce/about/54") },
  },
  "delegue-medical": {
    importance: {
      fr: "Le délégué médical (ou la déléguée médicale) fait le lien entre les laboratoires et les professionnels de santé : il présente les produits et transmet une information médicale fiable.",
      en: "Medical representatives link pharmaceutical companies and healthcare professionals: they present products and pass on reliable medical information.",
    },
    demand: {
      fr: [
        "Laboratoires pharmaceutiques présents au Mali et en Afrique de l'Ouest",
        "Grossistes-répartiteurs, distributeurs de dispositifs médicaux et agences de promotion médicale",
        "Des évolutions possibles avec l'expérience : superviseur, responsable de zone, marketing médical",
      ],
      en: [
        "Pharmaceutical companies operating in Mali and West Africa",
        "Wholesalers, medical device distributors and medical promotion agencies",
        "Career paths with experience: supervisor, area manager, medical marketing",
      ],
    },
  },
};
