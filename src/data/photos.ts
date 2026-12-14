/**
 * Photographies réelles des formations PEKA TRAINING CENTER.
 * Les fichiers sont générés par `npm run images` dans public/images/photos/.
 * `alt` et `caption` sont rédigés en français et en anglais.
 * `widths` doit refléter les largeurs produites par le script (jamais d'agrandissement).
 */
import type { Localized } from "../i18n/config";

export interface Photo {
  /** Nom de fichier descriptif, sans extension ni largeur. */
  id: string;
  alt: Localized<string>;
  /** Légende courte affichée dans la galerie et la visionneuse. */
  caption: Localized<string>;
  width: number;
  height: number;
  widths: number[];
}

const definePhoto = (
  id: string,
  alt: Localized<string>,
  caption: Localized<string>,
  width: number,
  height: number,
): Photo => ({
  id,
  alt,
  caption,
  width,
  height,
  widths: [480, 800, width].filter((w, i, all) => w <= width && all.indexOf(w) === i),
});

/** Visuels des formations (découpés dans la planche fournie par le centre ; libellé intégré à l'image). */
export const trainingVisuals = {
  bls: definePhoto(
    "visuel-formation-bls",
    {
      fr: "Visuel BLS – Basic Life Support : un formateur PEKA réalise des compressions thoraciques sur un mannequin devant des participants en blouse blanche",
      en: "BLS – Basic Life Support visual: a PEKA instructor performs chest compressions on a manikin in front of participants in white coats",
    },
    { fr: "BLS – Basic Life Support", en: "BLS – Basic Life Support" },
    762,
    504,
  ),
  acls: definePhoto(
    "visuel-formation-acls",
    {
      fr: "Visuel ACLS – Advanced Cardiovascular Life Support : une formatrice PEKA commente le tracé d'un moniteur cardiaque avec des soignants",
      en: "ACLS – Advanced Cardiovascular Life Support visual: a PEKA instructor discusses a cardiac monitor trace with healthcare workers",
    },
    { fr: "ACLS – Advanced Cardiovascular Life Support", en: "ACLS – Advanced Cardiovascular Life Support" },
    762,
    504,
  ),
  phtls: definePhoto(
    "visuel-formation-phtls",
    {
      fr: "Visuel PHTLS – Prehospital Trauma Life Support : des formateurs PEKA maintiennent la tête d'une victime portant un collier cervical",
      en: "PHTLS – Prehospital Trauma Life Support visual: PEKA instructors hold the head of a casualty wearing a cervical collar",
    },
    { fr: "PHTLS – Prehospital Trauma Life Support", en: "PHTLS – Prehospital Trauma Life Support" },
    762,
    504,
  ),
  premiersSecours: definePhoto(
    "visuel-formation-premiers-secours",
    {
      fr: "Visuel First Aid Level 1 – Premiers secours : une formatrice PEKA pose un bandage sur l'avant-bras d'un participant, trousse de secours à côté",
      en: "First Aid Level 1 visual: a PEKA instructor applies a bandage to a participant's forearm, with a first aid kit nearby",
    },
    { fr: "First Aid Level 1 – Premiers secours", en: "First Aid Level 1 – First aid" },
    762,
    504,
  ),
  aideSoignant: definePhoto(
    "visuel-formation-aide-soignant",
    {
      fr: "Visuel Aide-soignant(e) – Soins aux patients : deux aides-soignantes s'occupent d'une patiente alitée sous le regard d'une formatrice PEKA",
      en: "Nursing assistant – patient care visual: two nursing assistants look after a patient in bed while a PEKA instructor supervises",
    },
    { fr: "Aide-soignant(e) – Soins aux patients", en: "Nursing assistant – Patient care" },
    670,
    377,
  ),
  delegueMedical: definePhoto(
    "visuel-formation-delegue-medical",
    {
      fr: "Visuel Délégué médical – Communication et promotion médicale : une déléguée présente une brochure à un médecin devant des participants",
      en: "Medical representative visual: a representative presents a brochure to a doctor while trainees look on",
    },
    { fr: "Délégué(e) médical(e) – Promotion médicale", en: "Medical representative – Medical promotion" },
    670,
    377,
  ),
} satisfies Record<string, Photo>;

export const photos = {
  immobilisation: definePhoto(
    "immobilisation-plan-dur-collier-cervical",
    {
      fr: "Participants en gants immobilisant une victime sur un plan dur orange avec collier cervical lors d'une formation PEKA à Bamako",
      en: "Gloved participants immobilising a casualty on an orange spinal board with a cervical collar during a PEKA training session in Bamako",
    },
    { fr: "Immobilisation d'un traumatisé sur plan dur", en: "Immobilising a trauma patient on a spinal board" },
    960,
    1280,
  ),
  acls: definePhoto(
    "demonstration-defibrillateur-acls",
    {
      fr: "Formateur montrant l'utilisation d'un moniteur défibrillateur à un groupe de participants, mannequin de réanimation au premier plan",
      en: "Instructor demonstrating a monitor-defibrillator to a group of participants, with a resuscitation manikin in the foreground",
    },
    { fr: "Démonstration au moniteur défibrillateur", en: "Monitor-defibrillator demonstration" },
    1280,
    960,
  ),
  attelles: definePhoto(
    "attelles-depression-ventilation-ballon",
    {
      fr: "Victime simulée immobilisée avec des attelles à dépression sur un plan dur pendant qu'un participant ventile au ballon",
      en: "Simulated casualty immobilised with vacuum splints on a spinal board while a participant ventilates with a bag-valve mask",
    },
    { fr: "Attelles à dépression et ventilation au ballon", en: "Vacuum splints and bag-valve-mask ventilation" },
    960,
    1280,
  ),
  bls: definePhoto(
    "mannequins-rcp-defibrillateur-bls",
    {
      fr: "Deux formateurs derrière une table avec mannequins de réanimation cardio-pulmonaire, ballons de ventilation et défibrillateur automatisé externe",
      en: "Two instructors behind a table with CPR manikins, bag-valve masks and an automated external defibrillator",
    },
    { fr: "Poste de réanimation cardio-pulmonaire", en: "CPR training station" },
    810,
    1080,
  ),
  heimlich: definePhoto(
    "manoeuvre-heimlich-premiers-secours",
    {
      fr: "Formateur pratiquant la manœuvre de Heimlich sur un participant pour apprendre la désobstruction des voies aériennes",
      en: "Instructor performing the Heimlich manoeuvre on a participant to teach how to clear a blocked airway",
    },
    { fr: "Manœuvre de Heimlich", en: "Heimlich manoeuvre" },
    810,
    1080,
  ),
  coursTheorique: definePhoto(
    "cours-theorique-salle-formation",
    {
      fr: "Formateur présentant un cours théorique projeté devant des participants autour d'une table dans la salle de formation",
      en: "Instructor presenting a projected theory lesson to participants seated around a table in the training room",
    },
    { fr: "Cours théorique en salle", en: "Theory lesson in the training room" },
    960,
    1280,
  ),
  miseEnSituation: definePhoto(
    "mise-en-situation-victime-traumatisee",
    {
      fr: "Mise en situation : un participant évalue une victime simulée allongée au sol avec des bandages aux poignets",
      en: "Simulation exercise: a participant assesses a simulated casualty lying on the floor with bandaged wrists",
    },
    { fr: "Mise en situation d'une victime traumatisée", en: "Trauma casualty simulation" },
    720,
    960,
  ),
  participants: definePhoto(
    "participants-formation-peka",
    {
      fr: "Photo de groupe des participants d'une session de formation PEKA TRAINING CENTER devant l'entrée du centre",
      en: "Group photo of the participants of a PEKA TRAINING CENTER training session in front of the centre's entrance",
    },
    { fr: "Les participants d'une session", en: "Participants of a training session" },
    1280,
    960,
  ),
  moniteur: definePhoto(
    "moniteur-defibrillateur-materiel-voies-aeriennes",
    {
      fr: "Moniteur défibrillateur affichant un tracé ECG, mannequin et matériel de gestion des voies aériennes sur la table de formation",
      en: "Monitor-defibrillator showing an ECG trace, with a manikin and airway management equipment on the training table",
    },
    { fr: "Moniteur défibrillateur et matériel des voies aériennes", en: "Monitor-defibrillator and airway equipment" },
    960,
    1280,
  ),
  palettes: definePhoto(
    "formateur-palettes-defibrillation",
    {
      fr: "Formateur tenant les palettes de défibrillation au-dessus d'un mannequin, ballon de ventilation au premier plan",
      en: "Instructor holding defibrillation paddles above a manikin, with a bag-valve mask in the foreground",
    },
    { fr: "Présentation des palettes de défibrillation", en: "Presenting the defibrillation paddles" },
    960,
    1280,
  ),
  atelierRcp: definePhoto(
    "atelier-rcp-mannequins-salle",
    {
      fr: "Salle de formation avec une table recouverte de mannequins de réanimation et des participants autour",
      en: "Training room with a table covered in resuscitation manikins and participants gathered around it",
    },
    { fr: "Préparation de l'atelier de réanimation", en: "Setting up the resuscitation workshop" },
    810,
    1080,
  ),
  desobstruction: definePhoto(
    "exercice-desobstruction-voies-aeriennes",
    {
      fr: "Deux participants s'exerçant à la désobstruction des voies aériennes par compressions abdominales",
      en: "Two participants practising how to clear a blocked airway with abdominal thrusts",
    },
    { fr: "Exercice de désobstruction des voies aériennes", en: "Airway obstruction relief exercise" },
    810,
    1080,
  ),
  signeEtouffement: definePhoto(
    "exercice-signe-etouffement",
    {
      fr: "Participant reproduisant le signe universel d'étouffement, main portée à la gorge, lors d'un exercice pratique",
      en: "Participant making the universal choking sign, hand at the throat, during a practical exercise",
    },
    { fr: "Reconnaître le signe d'étouffement", en: "Recognising the choking sign" },
    810,
    1080,
  ),
  claquesDorsales: definePhoto(
    "claques-dorsales-desobstruction",
    {
      fr: "Participant pratiquant des claques dans le dos sur un apprenant penché en avant pour simuler une désobstruction",
      en: "Participant giving back blows to a learner leaning forward to simulate clearing a blocked airway",
    },
    { fr: "Claques dans le dos", en: "Back blows" },
    810,
    1080,
  ),
  echanges: definePhoto(
    "seance-theorique-echanges",
    {
      fr: "Participant levant la main pour poser une question pendant une séance théorique animée par un formateur",
      en: "Participant raising a hand to ask a question during a theory session led by an instructor",
    },
    { fr: "Questions et échanges en séance", en: "Questions and discussion during a session" },
    810,
    1080,
  ),
  briefing: definePhoto(
    "briefing-formation-salle",
    {
      fr: "Participants installés autour d'une grande table pendant le briefing d'une session de formation",
      en: "Participants seated around a large table during the briefing of a training session",
    },
    { fr: "Briefing de début de session", en: "Start-of-session briefing" },
    810,
    1080,
  ),
} satisfies Record<string, Photo>;

/**
 * Ordre de la galerie, pensé pour alterner gestes, matériel et moments de groupe.
 * Les photos paysage (ACLS, participants) tombent sur des cases normales de la grille éditoriale.
 */
export const galleryPhotos: Photo[] = [
  photos.immobilisation,
  photos.acls,
  photos.heimlich,
  photos.attelles,
  photos.coursTheorique,
  photos.palettes,
  photos.miseEnSituation,
  photos.desobstruction,
  photos.moniteur,
  photos.claquesDorsales,
  photos.participants,
  photos.bls,
  photos.echanges,
  photos.atelierRcp,
  photos.signeEtouffement,
  photos.briefing,
];

/** Chemin d'une variante générée. */
export function photoSrc(photo: Photo, width: number, format: "avif" | "webp"): string {
  return `/images/photos/${photo.id}-${width}.${format}`;
}

/** JPEG de repli (navigateurs anciens, Open Graph). */
export function photoFallback(photo: Photo): string {
  return `/images/photos/${photo.id}.jpg`;
}
