/**
 * Photographies réelles des formations PEKA TRAINING CENTER.
 * Les fichiers sont générés par `npm run images` dans public/images/photos/.
 * `widths` doit refléter les largeurs produites par le script (jamais d'agrandissement).
 */

export interface Photo {
  /** Nom de fichier descriptif, sans extension ni largeur. */
  id: string;
  alt: string;
  /** Légende courte affichée dans la galerie et la visionneuse. */
  caption: string;
  width: number;
  height: number;
  widths: number[];
}

const definePhoto = (id: string, alt: string, caption: string, width: number, height: number): Photo => ({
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
    "Visuel BLS – Basic Life Support : un formateur PEKA réalise des compressions thoraciques sur un mannequin devant des participants en blouse blanche",
    "BLS – Basic Life Support",
    762,
    504,
  ),
  acls: definePhoto(
    "visuel-formation-acls",
    "Visuel ACLS – Advanced Cardiovascular Life Support : une formatrice PEKA commente le tracé d'un moniteur cardiaque avec des soignants",
    "ACLS – Advanced Cardiovascular Life Support",
    762,
    504,
  ),
  phtls: definePhoto(
    "visuel-formation-phtls",
    "Visuel PHTLS – Prehospital Trauma Life Support : des formateurs PEKA maintiennent la tête d'une victime portant un collier cervical",
    "PHTLS – Prehospital Trauma Life Support",
    762,
    504,
  ),
  premiersSecours: definePhoto(
    "visuel-formation-premiers-secours",
    "Visuel First Aid Level 1 – Premiers secours : une formatrice PEKA pose un bandage sur l'avant-bras d'un participant, trousse de secours à côté",
    "First Aid Level 1 – Premiers secours",
    762,
    504,
  ),
} satisfies Record<string, Photo>;

export const photos = {
  immobilisation: definePhoto(
    "immobilisation-plan-dur-collier-cervical",
    "Participants en gants immobilisant une victime sur un plan dur orange avec collier cervical lors d'une formation PEKA à Bamako",
    "Immobilisation d'un traumatisé sur plan dur",
    960,
    1280,
  ),
  acls: definePhoto(
    "demonstration-defibrillateur-acls",
    "Formateur montrant l'utilisation d'un moniteur défibrillateur à un groupe de participants, mannequin de réanimation au premier plan",
    "Démonstration au moniteur défibrillateur",
    1280,
    960,
  ),
  attelles: definePhoto(
    "attelles-depression-ventilation-ballon",
    "Victime simulée immobilisée avec des attelles à dépression sur un plan dur pendant qu'un participant ventile au ballon",
    "Attelles à dépression et ventilation au ballon",
    960,
    1280,
  ),
  bls: definePhoto(
    "mannequins-rcp-defibrillateur-bls",
    "Deux formateurs derrière une table avec mannequins de réanimation cardio-pulmonaire, ballons de ventilation et défibrillateur automatisé externe",
    "Poste de réanimation cardio-pulmonaire",
    810,
    1080,
  ),
  heimlich: definePhoto(
    "manoeuvre-heimlich-premiers-secours",
    "Formateur pratiquant la manœuvre de Heimlich sur un participant pour apprendre la désobstruction des voies aériennes",
    "Manœuvre de Heimlich",
    810,
    1080,
  ),
  coursTheorique: definePhoto(
    "cours-theorique-salle-formation",
    "Formateur présentant un cours théorique projeté devant des participants autour d'une table dans la salle de formation",
    "Cours théorique en salle",
    960,
    1280,
  ),
  miseEnSituation: definePhoto(
    "mise-en-situation-victime-traumatisee",
    "Mise en situation : un participant évalue une victime simulée allongée au sol avec des bandages aux poignets",
    "Mise en situation d'une victime traumatisée",
    720,
    960,
  ),
  participants: definePhoto(
    "participants-formation-peka",
    "Photo de groupe des participants d'une session de formation PEKA TRAINING CENTER devant l'entrée du centre",
    "Les participants d'une session",
    1280,
    960,
  ),
  moniteur: definePhoto(
    "moniteur-defibrillateur-materiel-voies-aeriennes",
    "Moniteur défibrillateur affichant un tracé ECG, mannequin et matériel de gestion des voies aériennes sur la table de formation",
    "Moniteur défibrillateur et matériel des voies aériennes",
    960,
    1280,
  ),
  palettes: definePhoto(
    "formateur-palettes-defibrillation",
    "Formateur tenant les palettes de défibrillation au-dessus d'un mannequin, ballon de ventilation au premier plan",
    "Présentation des palettes de défibrillation",
    960,
    1280,
  ),
  atelierRcp: definePhoto(
    "atelier-rcp-mannequins-salle",
    "Salle de formation avec une table recouverte de mannequins de réanimation et des participants autour",
    "Préparation de l'atelier de réanimation",
    810,
    1080,
  ),
  desobstruction: definePhoto(
    "exercice-desobstruction-voies-aeriennes",
    "Deux participants s'exerçant à la désobstruction des voies aériennes par compressions abdominales",
    "Exercice de désobstruction des voies aériennes",
    810,
    1080,
  ),
  signeEtouffement: definePhoto(
    "exercice-signe-etouffement",
    "Participant reproduisant le signe universel d'étouffement, main portée à la gorge, lors d'un exercice pratique",
    "Reconnaître le signe d'étouffement",
    810,
    1080,
  ),
  claquesDorsales: definePhoto(
    "claques-dorsales-desobstruction",
    "Participant pratiquant des claques dans le dos sur un apprenant penché en avant pour simuler une désobstruction",
    "Claques dans le dos",
    810,
    1080,
  ),
  echanges: definePhoto(
    "seance-theorique-echanges",
    "Participant levant la main pour poser une question pendant une séance théorique animée par un formateur",
    "Questions et échanges en séance",
    810,
    1080,
  ),
  briefing: definePhoto(
    "briefing-formation-salle",
    "Participants installés autour d'une grande table pendant le briefing d'une session de formation",
    "Briefing de début de session",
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
