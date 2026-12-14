/**
 * Textes de l'interface en français (langue de référence).
 * Le dictionnaire anglais (en.ts) doit avoir exactement la même forme : TypeScript le vérifie.
 * Les titres avec une partie mise en valeur sont découpés en { lead, highlight }.
 * Les contenus métier (formations, photos, engagements) sont dans src/data/.
 */
export const fr = {
  common: {
    skipToContent: "Aller au contenu",
    breadcrumbLabel: "Fil d'Ariane",
    logoHome: "accueil",
    socialProfile: (name: string, network: string) => `${name} sur ${network}`,
    languageLabel: "Langue du site",
  },
  nav: {
    home: "Accueil",
    trainings: "Nos formations",
    about: "À propos",
    gallery: "Galerie",
    contact: "Contact",
  },
  header: {
    mainNavLabel: "Navigation principale",
    join: "Nous rejoindre",
    openMenu: "Ouvrir le menu",
  },
  mobileMenu: {
    label: "Menu",
    close: "Fermer le menu",
    navLabel: "Navigation mobile",
    joinCommunity: "Rejoindre la communauté",
    call: (phone: string) => `Appeler le ${phone}`,
  },
  whatsapp: {
    floatingLabel: "Écrire à PEKA TRAINING CENTER sur WhatsApp",
    floatingTooltip: "Une question ? Écrivez-nous",
    generalMessage: "Bonjour PEKA TRAINING CENTER, je souhaite avoir des informations sur vos formations.",
    trainingMessage: (training: string) =>
      `Bonjour PEKA TRAINING CENTER, je souhaite avoir des informations sur la formation ${training}.`,
    scheduleMessage:
      "Bonjour PEKA TRAINING CENTER, je souhaite connaître les prochaines dates et les conditions d'inscription.",
  },
  footer: {
    description: "Centre de formation en santé à Bamako : premiers secours, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés.",
    whatsappGroup: "Groupe WhatsApp",
    navTitle: "Navigation",
    navLabel: "Navigation du pied de page",
    trainingsTitle: "Formations",
    contactTitle: "Contact",
    whatsappAt: (phone: string) => `WhatsApp au ${phone}`,
    maps: "Voir sur Google Maps",
    rights: "Tous droits réservés.",
    backToTop: "Retour en haut",
    ctaTitle: "Une question sur nos formations ?",
    ctaText: (phone: string) => `Dates, inscription, formation de groupe : écrivez-nous ou appelez le ${phone}.`,
    ctaRequest: "Demander des informations",
  },
  hero: {
    eyebrow: "Centre de formation en santé · Bamako, Mali",
    title: { lead: "Se former pour mieux", highlight: "sauver des vies." },
    intro: "Développez vos compétences en premiers secours, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés avec",
    discover: "Découvrir nos formations",
    whatsapp: "Nous contacter sur WhatsApp",
    trainingsLabel: "Nos formations",
    photoBadge: "Séance pratique",
    mottoLabel: "Notre devise",
  },
  presentation: {
    eyebrow: "Le centre",
    title: { lead: "Forme aujourd'hui les acteurs des urgences", highlight: "de demain." },
    intro:
      "PEKA TRAINING CENTER accompagne les apprenants et les professionnels de santé qui souhaitent développer leurs compétences en secourisme, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés. Le centre propose des formations théoriques et pratiques pour renforcer les capacités de chacun face aux situations d'urgence.",
    aboutLink: "Découvrir notre engagement",
  },
  trainingsSection: {
    eyebrow: "Nos formations",
    title: { lead: "Six programmes pour agir", highlight: "face à l'urgence." },
    intro:
      "Du geste qui sauve aux prises en charge avancées : des formations en premiers secours, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés à Bamako.",
    all: "Toutes les formations",
  },
  why: {
    eyebrow: "Pourquoi PEKA",
    title: { lead: "Une formation qui prépare", highlight: "au terrain." },
    intro:
      "Transmettre des connaissances utiles, renforcer la pratique et contribuer à une meilleure réponse face aux urgences : c'est l'engagement du centre.",
  },
  motto: {
    eyebrow: "Notre devise",
    title: { lead: "Peka Training Center,", highlight: "plus proche de vous." },
    location: (street: string) => `Des formations aux gestes d'urgence proposées au cœur de Bamako, à ${street}.`,
  },
  galleryPreview: {
    eyebrow: "En images",
    title: { lead: "Au cœur de nos", highlight: "séances pratiques." },
    intro:
      "Immobilisation, défibrillation, désobstruction des voies aériennes : des photos prises lors des séances de la 1ʳᵉ édition au sein de PEKA TRAINING CENTER à Bamako.",
    seeAll: (count: number) => `Voir toute la galerie (${count} photos)`,
  },
  community: {
    eyebrow: "Communauté PEKA",
    title: { lead: "Rejoignez la communauté", highlight: "PEKA", trail: "sur WhatsApp." },
    text: "Rejoignez le groupe officiel de PEKA TRAINING CENTER pour rester informé et échanger avec la communauté du centre.",
    join: "Rejoindre le groupe",
  },
  contactSection: {
    eyebrow: "Contact",
    title: { lead: "Une question sur une formation ?", highlight: "Parlons-en." },
    intro:
      "Appelez-nous, écrivez-nous ou envoyez votre demande via le formulaire : l'équipe vous répond pour les dates, les conditions et les inscriptions.",
    label: "Nous contacter",
    detailsTitle: "Coordonnées",
    detailsText: "Centre de formation en santé à Bamako.",
    formTitle: "Demande d'informations",
  },
  contactDetails: {
    address: "Adresse",
    maps: "Rechercher sur Google Maps",
    phones: "Téléphones",
    email: "E-mail",
    socials: "Réseaux sociaux",
  },
  contactForm: {
    fullName: "Nom complet",
    phone: "Téléphone",
    phoneTitle: "Numéro de téléphone (8 à 20 chiffres, espaces ou +)",
    email: "Adresse e-mail",
    optional: "Facultatif",
    message: "Message",
    messagePlaceholder: "Vos questions : dates, conditions d'inscription, formation de groupe…",
    help: "Choisissez votre canal : votre message est préparé automatiquement dans WhatsApp ou dans votre messagerie, il ne vous reste qu'à l'envoyer. Aucune donnée n'est enregistrée sur ce site.",
    sendWhatsapp: "Envoyer via WhatsApp",
    sendEmail: "Envoyer par e-mail",
    confirmWhatsapp: (phone: string) =>
      `Votre message est prêt dans WhatsApp : il ne vous reste qu'à appuyer sur « Envoyer » pour le transmettre au ${phone}.`,
    confirmEmail: (email: string) => `Votre messagerie s'est ouverte avec la demande pré-remplie : envoyez-la à ${email}.`,
    trainingsLegend: "Formations souhaitées",
    multipleChoice: "Plusieurs choix possibles",
    noTrainingHint: "Aucune case cochée : nous vous conseillerons la formation adaptée.",
  },
  inquiry: {
    greeting: (name: string) => `Bonjour ${name},`,
    intro: "Je souhaite obtenir des renseignements sur vos formations.",
    fullName: "Nom complet",
    phone: "Téléphone",
    email: "E-mail",
    trainingOne: "Formation souhaitée",
    trainingMany: "Formations souhaitées",
    unspecified: "Non précisée",
    message: "Message",
    subject: (trainings: string) => `Demande d'informations — ${trainings}`,
    /** Séparateur « libellé : valeur » (espace avant les deux-points en français). */
    separator: " : ",
  },
  trainingCard: {
    inquire: "Se renseigner",
    see: (acronym: string) => `Voir la formation ${acronym}`,
  },
  trainingPage: {
    badge: (label: string) => `Formation ${label}`,
    requestInfo: "Demander des informations",
    whatsapp: "Écrire sur WhatsApp",
    skillsEyebrow: "Programme",
    skillsTitle: { lead: "Les compétences", highlight: "travaillées" },
    skillsIntro:
      "Une alternance d'apports théoriques et d'exercices pratiques sur mannequins et en mises en situation.",
    marketEyebrow: "Importance et débouchés",
    marketTitle: { lead: "Pourquoi cette formation", highlight: "compte." },
    sourceLabel: (name: string) => `Source : ${name}.`,
    sourceLink: "Consulter la source",
    othersEyebrow: "À découvrir aussi",
    othersTitle: { lead: "Nos autres", highlight: "formations" },
    notFound: "Formation introuvable",
  },
  practicalInfo: {
    title: "Dates, durée, tarifs et conditions d'inscription",
    text: "Ces informations vous sont communiquées sur demande, en fonction des prochaines sessions.",
    whatsapp: "Demander sur WhatsApp",
    form: "Formulaire de contact",
  },
  gallery: {
    enlarge: (caption: string) => `Agrandir la photo : ${caption}`,
    viewerLabel: "Visionneuse de photos",
    closeViewer: "Fermer la visionneuse",
    previous: "Photo précédente",
    next: "Photo suivante",
  },
  consent: {
    label: "Consentement à la mesure d'audience",
    text: "Nous souhaitons mesurer la fréquentation du site (Google Analytics) pour l'améliorer. Aucune donnée n'est collectée sans votre accord.",
    accept: "Accepter",
    refuse: "Refuser",
  },
  pages: {
    home: {
      metaTitle: (name: string) => `${name} — Centre de formation en santé à Bamako`,
      metaDescription:
        "Formations en premiers secours, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés à Bamako : BLS, ACLS, PHTLS, First Aid Level 1, aide-soignant(e) et délégué(e) médical(e) avec PEKA TRAINING CENTER.",
    },
    trainings: {
      metaTitle: "Formations BLS, ACLS, PHTLS, aide-soignant et délégué médical à Bamako",
      metaDescription:
        "Découvrez les six formations de PEKA TRAINING CENTER à Bamako : BLS, ACLS, PHTLS, premiers secours, aide-soignant(e) et délégué(e) médical(e).",
      title: { lead: "Des formations pour agir", highlight: "quand chaque minute compte." },
      intro:
        "Secourisme, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés : six programmes théoriques et pratiques proposés à Bamako, pour les apprenants comme pour les professionnels de santé.",
      listLabel: "Liste des formations",
    },
    about: {
      metaTitle: "À propos — Centre de formation aux urgences à Bamako",
      metaDescription:
        "PEKA TRAINING CENTER, centre de formation en santé à Baco Djicoroni ACI, Bamako : secourisme, réanimation cardiovasculaire et prise en charge préhospitalière des polytraumatisés. Peka Training Center, plus proche de vous.",
      title: { lead: "Transmettre les gestes", highlight: "qui sauvent." },
      intro:
        "Basé à Baco Djicoroni ACI, à Bamako, PEKA TRAINING CENTER s'engage à transmettre des connaissances utiles, à renforcer la pratique et à contribuer à une meilleure réponse face aux urgences.",
      photoLabel: "Photo des participants",
    },
    gallery: {
      metaTitle: "Galerie — Nos formations en images",
      metaDescription:
        "Photos des séances de formation de PEKA TRAINING CENTER à Bamako : réanimation cardio-pulmonaire, défibrillation, immobilisation et premiers secours.",
      title: { lead: "Nos formations", highlight: "en images." },
      intro:
        "Des photos prises lors des séances de la 1ʳᵉ édition au sein de PEKA TRAINING CENTER à Bamako : gestes de réanimation, défibrillation, immobilisation des traumatisés, désobstruction des voies aériennes et temps d'échange. Touchez une photo pour l'agrandir.",
      listLabel: "Photos des formations",
    },
    contact: {
      metaTitle: "Contact et inscriptions — PEKA TRAINING CENTER Bamako",
      metaDescription: (address: string) =>
        `Contactez PEKA TRAINING CENTER à ${address} : téléphone, WhatsApp, e-mail et formulaire de demande d'informations sur les formations.`,
      title: { lead: "Parlons de", highlight: "votre formation." },
      intro:
        "Une question sur un programme, les prochaines sessions ou une inscription ? Appelez-nous, écrivez-nous sur WhatsApp ou remplissez le formulaire.",
    },
    notFound: {
      metaTitle: "Page introuvable",
      metaDescription: "La page demandée n'existe pas ou a été déplacée.",
      eyebrow: "Erreur 404",
      title: { lead: "Cette page est", highlight: "introuvable." },
      text: "Le lien est peut-être incorrect ou la page a été déplacée. Retrouvez nos formations depuis l'accueil.",
      backHome: "Retour à l'accueil",
    },
  },
  seo: {
    defaultImageAlt: "Séance de formation pratique chez PEKA TRAINING CENTER à Bamako",
    knowsAbout: [
      "Premiers secours",
      "Réanimation cardio-pulmonaire",
      "Basic Life Support",
      "Advanced Cardiovascular Life Support",
      "Prehospital Trauma Life Support",
      "Prise en charge préhospitalière des polytraumatisés",
      "Formation d'aide-soignant",
      "Formation de délégué médical",
    ],
  },
};

export type Messages = typeof fr;
