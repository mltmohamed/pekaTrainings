/**
 * Génère les balises <head> d'une page : title, description, canonical,
 * Open Graph, Twitter Cards et données structurées JSON-LD.
 * Utilisé par l'export `meta` de chaque route.
 */
import type { MetaDescriptor } from "react-router";
import { site } from "~/data/site";
import { absoluteUrl } from "~/lib/env";

interface PageMetaOptions {
  /** Titre de la page (le nom du centre est ajouté automatiquement). */
  title: string;
  description: string;
  /** Chemin canonique, ex. "/formations/bls". */
  path: string;
  /** Image de partage (chemin public). */
  image?: string;
  imageAlt?: string;
  /** Objets Schema.org à injecter. */
  schemas?: object[];
  noIndex?: boolean;
}

export function pageMeta({
  title,
  description,
  path,
  image = site.ogImage,
  imageAlt = "Séance de formation pratique chez PEKA TRAINING CENTER à Bamako",
  schemas = [],
  noIndex = false,
}: PageMetaOptions): MetaDescriptor[] {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "robots", content: noIndex ? "noindex, follow" : "index, follow, max-image-preview:large" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "fr_FR" },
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
