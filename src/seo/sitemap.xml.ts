/** sitemap.xml généré au build à partir du plan du site et du catalogue de formations. */
import { trainingPath, trainings } from "~/data/trainings";
import { absoluteUrl } from "~/lib/env";

const STATIC_PAGES: { path: string; priority: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/formations", priority: "0.9" },
  { path: "/a-propos", priority: "0.7" },
  { path: "/galerie", priority: "0.6" },
  { path: "/contact", priority: "0.8" },
];

export function loader() {
  const lastModified = new Date().toISOString().slice(0, 10);
  const pages = [
    ...STATIC_PAGES,
    ...trainings.map((training) => ({ path: trainingPath(training), priority: "0.9" })),
  ];

  const urls = pages
    .map(
      (page) =>
        `  <url>\n    <loc>${absoluteUrl(page.path)}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <priority>${page.priority}</priority>\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
