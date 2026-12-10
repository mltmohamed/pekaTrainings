/**
 * Données structurées Schema.org.
 * Seules des informations fournies par le centre sont publiées :
 * aucun avis, note, accréditation ni horaire inventé.
 */
import { site } from "~/data/site";
import { trainingDisplayName, trainingPath, type Training } from "~/data/trainings";
import { absoluteUrl } from "~/lib/env";

const organizationId = () => `${absoluteUrl("/")}#organisation`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": organizationId(),
    name: site.name,
    alternateName: "PEKA Training Center Bamako",
    slogan: site.motto.join(" • "),
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl(site.logo.png),
    image: absoluteUrl(site.ogImage),
    email: site.email,
    telephone: site.phones.map((phone) => phone.e164),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "Country", name: site.address.country },
    sameAs: site.socials.filter((social) => social.isProfile).map((social) => social.url),
    knowsAbout: [
      "Premiers secours",
      "Réanimation cardio-pulmonaire",
      "Basic Life Support",
      "Advanced Cardiovascular Life Support",
      "Prehospital Trauma Life Support",
      "Prise en charge préhospitalière",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "fr",
    publisher: { "@id": organizationId() },
  };
}

export function courseSchema(training: Training) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: trainingDisplayName(training),
    alternateName: training.frenchName,
    description: training.intro,
    url: absoluteUrl(trainingPath(training)),
    inLanguage: "fr",
    teaches: training.skills,
    provider: { "@type": "EducationalOrganization", "@id": organizationId(), name: site.name, url: absoluteUrl("/") },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
