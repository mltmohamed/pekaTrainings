/**
 * Génère les balises <head> d'une page : title, description, canonical, hreflang,
 * Open Graph, Twitter Cards et données structurées JSON-LD.
 * Utilisé par l'export `meta` de chaque route.
 */
import type { MetaDescriptor } from "react-router";
import { site } from "~/data/site";
import { DEFAULT_LOCALE, LOCALES, localeInfo, type Locale, type Localized } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { absoluteUrl } from "~/lib/env";

interface PageMetaOptions {
  locale: Locale;
  /** Titre de la page (le nom du centre est ajouté automatiquement). */
  title: string;
  description: string;
  /** Adresse de la page dans chaque langue ; celle de `locale` devient l'URL canonique. */
  alternates: Localized<string>;
  /** Image de partage (chemin public). */
  image?: string;
  imageAlt?: string;
  /** Objets Schema.org à injecter. */
  schemas?: object[];
  noIndex?: boolean;
}

/** Balises hreflang : une par langue + x-default (langue par défaut). */
function hreflangLinks(alternates: Localized<string>): MetaDescriptor[] {
  return [
    ...LOCALES.map((locale) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang: localeInfo[locale].htmlLang,
      href: absoluteUrl(alternates[locale]),
    })),
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: absoluteUrl(alternates[DEFAULT_LOCALE]) },
  ];
}

export function pageMeta({
  locale,
  title,
  description,
  alternates,
  image = site.ogImage,
  imageAlt = getMessages(locale).seo.defaultImageAlt,
  schemas = [],
  noIndex = false,
}: PageMetaOptions): MetaDescriptor[] {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const url = absoluteUrl(alternates[locale]);
  const imageUrl = absoluteUrl(image);
  const otherLocales = LOCALES.filter((other) => other !== locale);

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "robots", content: noIndex ? "noindex, follow" : "index, follow, max-image-preview:large" },
    { tagName: "link", rel: "canonical", href: url },
    ...(noIndex ? [] : hreflangLinks(alternates)),
    { property: "og:type", content: "website" },
    { property: "og:locale", content: localeInfo[locale].ogLocale },
    ...otherLocales.map((other) => ({ property: "og:locale:alternate", content: localeInfo[other].ogLocale })),
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
    ...schemas.map((schema) => ({ "script:ld+json": schema })),
  ];
}
