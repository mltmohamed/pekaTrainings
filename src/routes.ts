import { index, layout, prefix, route, type RouteConfig } from "@react-router/dev/routes";
import { pageSegments } from "./i18n/paths";

/**
 * Plan du site, décliné par langue : français à la racine, anglais sous /en.
 * Chaque page est pré-rendue en HTML statique (voir react-router.config.ts).
 * Une même page sert les deux langues : elle lit la langue dans l'URL (useI18n).
 */
function localizedPages(locale: "fr" | "en") {
  const id = (name: string) => `${locale}-${name}`;
  return [
    index("pages/HomePage.tsx", { id: id("home") }),
    route(pageSegments.trainings[locale], "pages/TrainingsPage.tsx", { id: id("trainings") }),
    route(`${pageSegments.trainings[locale]}/:slug`, "pages/TrainingDetailPage.tsx", { id: id("training") }),
    route(pageSegments.about[locale], "pages/AboutPage.tsx", { id: id("about") }),
    route(pageSegments.gallery[locale], "pages/GalleryPage.tsx", { id: id("gallery") }),
    route(pageSegments.contact[locale], "pages/ContactPage.tsx", { id: id("contact") }),
    route("*", "pages/NotFoundPage.tsx", { id: id("not-found") }),
  ];
}

export default [
  layout("layouts/SiteLayout.tsx", [...prefix("en", localizedPages("en")), ...localizedPages("fr")]),
  route("sitemap.xml", "seo/sitemap.xml.ts"),
  route("robots.txt", "seo/robots.txt.ts"),
] satisfies RouteConfig;
