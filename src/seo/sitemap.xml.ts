/**
 * sitemap.xml généré au build : chaque page dans chaque langue,
 * avec ses équivalents déclarés en xhtml:link (hreflang).
 */
import { DEFAULT_LOCALE, LOCALES, localeInfo, type Localized } from "~/i18n/config";
import { pageAlternates, trainingAlternates, type PageKey } from "~/i18n/paths";
import { trainings } from "~/data/trainings";
import { absoluteUrl } from "~/lib/env";

const PAGE_PRIORITIES: Record<PageKey, string> = {
  home: "1.0",
  trainings: "0.9",
  about: "0.7",
  gallery: "0.6",
  contact: "0.8",
};

function alternateLinks(alternates: Localized<string>): string {
  const links = LOCALES.map(
    (locale) =>
      `    <xhtml:link rel="alternate" hreflang="${localeInfo[locale].htmlLang}" href="${absoluteUrl(alternates[locale])}"/>`,
  );
  links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(alternates[DEFAULT_LOCALE])}"/>`);
  return links.join("\n");
}

export function loader() {
  const lastModified = new Date().toISOString().slice(0, 10);
  const pages = [
    ...(Object.keys(PAGE_PRIORITIES) as PageKey[]).map((page) => ({
      alternates: pageAlternates(page),
      priority: PAGE_PRIORITIES[page],
    })),
    ...trainings.map((training) => ({ alternates: trainingAlternates(training), priority: "0.9" })),
  ];

  const urls = pages
    .flatMap((page) =>
      LOCALES.map(
        (locale) =>
          `  <url>\n    <loc>${absoluteUrl(page.alternates[locale])}</loc>\n${alternateLinks(page.alternates)}\n    <lastmod>${lastModified}</lastmod>\n    <priority>${page.priority}</priority>\n  </url>`,
      ),
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
