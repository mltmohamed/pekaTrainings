/** Textes de l'interface en anglais (même forme que fr.ts, vérifiée par TypeScript). */
import type { Messages } from "./fr";

export const en: Messages = {
  common: {
    skipToContent: "Skip to content",
    breadcrumbLabel: "Breadcrumb",
    logoHome: "home",
    socialProfile: (name, network) => `${name} on ${network}`,
    languageLabel: "Site language",
  },
  nav: {
    home: "Home",
    trainings: "Our courses",
    about: "About",
    gallery: "Gallery",
    contact: "Contact",
  },
  header: {
    mainNavLabel: "Main navigation",
    join: "Join us",
    openMenu: "Open menu",
  },
  mobileMenu: {
    label: "Menu",
    close: "Close menu",
    navLabel: "Mobile navigation",
    joinCommunity: "Join the community",
    call: (phone) => `Call ${phone}`,
  },
  whatsapp: {
    floatingLabel: "Message PEKA TRAINING CENTER on WhatsApp",
    floatingTooltip: "Any questions? Message us",
    generalMessage: "Hello PEKA TRAINING CENTER, I would like some information about your courses.",
    trainingMessage: (training) => `Hello PEKA TRAINING CENTER, I would like some information about the ${training} course.`,
    scheduleMessage: "Hello PEKA TRAINING CENTER, I would like to know the upcoming dates and enrolment requirements.",
  },
  footer: {
    description: "Healthcare training centre in Bamako: first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients.",
    whatsappGroup: "WhatsApp group",
    navTitle: "Navigation",
    navLabel: "Footer navigation",
    trainingsTitle: "Courses",
    contactTitle: "Contact",
    whatsappAt: (phone) => `WhatsApp ${phone}`,
    maps: "View on Google Maps",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    ctaTitle: "Questions about our courses?",
    ctaText: (phone) => `Dates, enrolment, group training: message us or call ${phone}.`,
    ctaRequest: "Request information",
  },
  hero: {
    eyebrow: "Healthcare training centre · Bamako, Mali",
    title: { lead: "Train today to", highlight: "save lives." },
    intro: "Build your skills in first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients with",
    discover: "Explore our courses",
    whatsapp: "Contact us on WhatsApp",
    trainingsLabel: "Our courses",
    photoBadge: "Practical session",
    mottoLabel: "Our motto",
  },
  presentation: {
    eyebrow: "The centre",
    title: { lead: "Training today the emergency responders", highlight: "of tomorrow." },
    intro:
      "PEKA TRAINING CENTER supports learners and healthcare professionals who want to build their skills in first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients. The centre offers theoretical and practical courses to strengthen everyone's ability to respond to emergencies.",
    aboutLink: "Discover our commitment",
  },
  trainingsSection: {
    eyebrow: "Our courses",
    title: { lead: "Six programmes to act", highlight: "in an emergency." },
    intro:
      "From life-saving basics to advanced care: courses in first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients in Bamako.",
    all: "All courses",
  },
  why: {
    eyebrow: "Why PEKA",
    title: { lead: "Training that prepares you", highlight: "for the field." },
    intro:
      "Sharing useful knowledge, strengthening practice and helping improve emergency response: that is the centre's commitment.",
  },
  motto: {
    eyebrow: "Our motto",
    title: { lead: "Peka Training Center,", highlight: "closer to you." },
    location: (street) => `Emergency skills courses in the heart of Bamako, at ${street}.`,
  },
  galleryPreview: {
    eyebrow: "In pictures",
    title: { lead: "Inside our", highlight: "practical sessions." },
    intro:
      "Immobilisation, defibrillation, airway clearance: photos taken during the sessions of the 1st edition at PEKA TRAINING CENTER in Bamako.",
    seeAll: (count) => `View the full gallery (${count} photos)`,
  },
  community: {
    eyebrow: "PEKA community",
    title: { lead: "Join the", highlight: "PEKA", trail: "community on WhatsApp." },
    text: "Join the official PEKA TRAINING CENTER group to stay informed and connect with the centre's community.",
    join: "Join the group",
  },
  contactSection: {
    eyebrow: "Contact",
    title: { lead: "Questions about a course?", highlight: "Let's talk." },
    intro:
      "Call us, message us or send your request through the form: the team will get back to you about dates, requirements and enrolment.",
    label: "Contact us",
    detailsTitle: "Contact details",
    detailsText: "Healthcare training centre in Bamako.",
    formTitle: "Information request",
  },
  contactDetails: {
    address: "Address",
    maps: "Search on Google Maps",
    phones: "Phone numbers",
    email: "Email",
    socials: "Social media",
  },
  contactForm: {
    fullName: "Full name",
    phone: "Phone",
    phoneTitle: "Phone number (8 to 20 digits, spaces or +)",
    email: "Email address",
    optional: "Optional",
    message: "Message",
    messagePlaceholder: "Your questions: dates, enrolment requirements, group training…",
    help: "Choose your channel: your message is prepared automatically in WhatsApp or your email app, all you have to do is send it. No data is stored on this site.",
    sendWhatsapp: "Send via WhatsApp",
    sendEmail: "Send by email",
    confirmWhatsapp: (phone) => `Your message is ready in WhatsApp: just tap "Send" to deliver it to ${phone}.`,
    confirmEmail: (email) => `Your email app has opened with the request pre-filled: send it to ${email}.`,
    trainingsLegend: "Courses of interest",
    multipleChoice: "Several choices possible",
    noTrainingHint: "Nothing ticked? We will recommend the right course for you.",
  },
  inquiry: {
    greeting: (name) => `Hello ${name},`,
    intro: "I would like some information about your courses.",
    fullName: "Full name",
    phone: "Phone",
    email: "Email",
    trainingOne: "Course of interest",
    trainingMany: "Courses of interest",
    unspecified: "Not specified",
    message: "Message",
    subject: (trainings) => `Information request — ${trainings}`,
    separator: ": ",
  },
  trainingCard: {
    inquire: "Enquire",
    see: (acronym) => `View the ${acronym} course`,
  },
  trainingPage: {
    badge: (label) => `${label} course`,
    requestInfo: "Request information",
    whatsapp: "Message on WhatsApp",
    skillsEyebrow: "Programme",
    skillsTitle: { lead: "Skills", highlight: "covered" },
    skillsIntro: "A mix of theory and hands-on practice on manikins and in realistic scenarios.",
    marketEyebrow: "Why it matters",
    marketTitle: { lead: "Why this course", highlight: "counts." },
    sourceLabel: (name) => `Source: ${name}.`,
    sourceLink: "Read the source",
    othersEyebrow: "Also worth exploring",
    othersTitle: { lead: "Our other", highlight: "courses" },
    notFound: "Course not found",
  },
  practicalInfo: {
    title: "Dates, duration, fees and enrolment requirements",
    text: "This information is provided on request, based on upcoming sessions.",
    whatsapp: "Ask on WhatsApp",
    form: "Contact form",
  },
  gallery: {
    enlarge: (caption) => `Enlarge photo: ${caption}`,
    viewerLabel: "Photo viewer",
    closeViewer: "Close viewer",
    previous: "Previous photo",
    next: "Next photo",
  },
  consent: {
    label: "Analytics consent",
    text: "We would like to measure site traffic (Google Analytics) to improve the site. No data is collected without your consent.",
    accept: "Accept",
    refuse: "Decline",
  },
  pages: {
    home: {
      metaTitle: (name) => `${name} — Healthcare training centre in Bamako`,
      metaDescription:
        "Courses in Bamako in first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients: BLS, ACLS, PHTLS, First Aid Level 1, nursing assistant and medical representative courses with PEKA TRAINING CENTER.",
    },
    trainings: {
      metaTitle: "BLS, ACLS, PHTLS, nursing assistant and medical rep courses in Bamako",
      metaDescription:
        "Explore PEKA TRAINING CENTER's six courses in Bamako: BLS, ACLS, PHTLS, first aid, nursing assistant and medical representative.",
      title: { lead: "Courses to help you act", highlight: "when every minute counts." },
      intro:
        "First aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients: six theoretical and practical programmes in Bamako, for learners and healthcare professionals alike.",
      listLabel: "List of courses",
    },
    about: {
      metaTitle: "About — Emergency care training centre in Bamako",
      metaDescription:
        "PEKA TRAINING CENTER, a healthcare training centre in Baco Djicoroni ACI, Bamako: first aid, cardiopulmonary resuscitation and prehospital care of polytrauma patients. Peka Training Center, closer to you.",
      title: { lead: "Passing on the skills", highlight: "that save lives." },
      intro:
        "Based in Baco Djicoroni ACI, Bamako, PEKA TRAINING CENTER is committed to sharing useful knowledge, strengthening practice and helping improve emergency response.",
      photoLabel: "Photo of the participants",
    },
    gallery: {
      metaTitle: "Gallery — Our courses in pictures",
      metaDescription:
        "Photos of PEKA TRAINING CENTER's training sessions in Bamako: cardiopulmonary resuscitation, defibrillation, immobilisation and first aid.",
      title: { lead: "Our courses", highlight: "in pictures." },
      intro:
        "Photos taken during the sessions of the 1st edition at PEKA TRAINING CENTER in Bamako: resuscitation, defibrillation, trauma immobilisation, airway clearance and discussion time. Tap a photo to enlarge it.",
      listLabel: "Training photos",
    },
    contact: {
      metaTitle: "Contact and enrolment — PEKA TRAINING CENTER Bamako",
      metaDescription: (address) =>
        `Contact PEKA TRAINING CENTER at ${address}: phone, WhatsApp, email and an information request form for our courses.`,
      title: { lead: "Let's talk about", highlight: "your training." },
      intro:
        "A question about a programme, upcoming sessions or enrolment? Call us, message us on WhatsApp or fill in the form.",
    },
    notFound: {
      metaTitle: "Page not found",
      metaDescription: "The page you requested does not exist or has been moved.",
      eyebrow: "Error 404",
      title: { lead: "This page", highlight: "cannot be found." },
      text: "The link may be incorrect or the page may have moved. Find our courses from the home page.",
      backHome: "Back to home",
    },
  },
  seo: {
    defaultImageAlt: "Practical training session at PEKA TRAINING CENTER in Bamako",
    knowsAbout: [
      "First aid",
      "Cardiopulmonary resuscitation",
      "Basic Life Support",
      "Advanced Cardiovascular Life Support",
      "Prehospital Trauma Life Support",
      "Prehospital care of polytrauma patients",
      "Nursing assistant training",
      "Medical representative training",
    ],
  },
};
