/** robots.txt généré au build (référence l'URL absolue du sitemap). */
import { absoluteUrl } from "~/lib/env";

export function loader() {
  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${absoluteUrl("/sitemap.xml")}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
