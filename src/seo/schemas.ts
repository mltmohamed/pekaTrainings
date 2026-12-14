/**
 * Données structurées Schema.org, dans la langue de la page.
 * Seules des informations fournies par le centre sont publiées :
 * aucun avis, note, accréditation ni horaire inventé.
 */
import { site } from "~/data/site";
import { trainingDisplayName, type Training } from "~/data/trainings";
import { DEFAULT_LOCALE, localeInfo, type Locale } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pagePath, trainingPath } from "~/i18n/paths";
import { absoluteUrl } from "~/lib/env";

/** Identifiant unique de l'organisation, commun aux deux langues. */
const organizationId = () => `${absoluteUrl(pagePath("home", DEFAULT_LOCALE))}#organisation`;

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": organizationId(),
    name: site.name,
    alternateName: "PEKA Training Center Bamako",
    slogan: site.motto[locale],
    description: site.description[locale],
    url: absoluteUrl(pagePath("home", locale)),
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
    knowsAbout: getMessages(locale).seo.knowsAbout,
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(pagePath("home", locale)),
    inLanguage: localeInfo[locale].htmlLang,
    publisher: { "@id": organizationId() },
  };
}

export function courseSchema(training: Training, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: trainingDisplayName(training, locale),
    alternateName: training.subtitle[locale],
    description: training.intro[locale],
    url: absoluteUrl(trainingPath(training, locale)),
    inLanguage: localeInfo[locale].htmlLang,
    teaches: training.skills[locale].length > 0 ? training.skills[locale] : undefined,
    provider: {
      "@type": "EducationalOrganization",
      "@id": organizationId(),
      name: site.name,
      url: absoluteUrl(pagePath("home", locale)),
    },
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
