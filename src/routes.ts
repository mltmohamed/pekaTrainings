import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

/** Plan du site. Chaque page est pré-rendue en HTML statique (voir react-router.config.ts). */
export default [
  layout("layouts/SiteLayout.tsx", [
    index("pages/HomePage.tsx"),
    route("formations", "pages/TrainingsPage.tsx"),
    route("formations/:slug", "pages/TrainingDetailPage.tsx"),
    route("a-propos", "pages/AboutPage.tsx"),
    route("galerie", "pages/GalleryPage.tsx"),
    route("contact", "pages/ContactPage.tsx"),
    route("*", "pages/NotFoundPage.tsx"),
  ]),
  route("sitemap.xml", "seo/sitemap.xml.ts"),
  route("robots.txt", "seo/robots.txt.ts"),
] satisfies RouteConfig;
