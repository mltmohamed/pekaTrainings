/**
 * Variables d'environnement publiques (voir .env.example).
 * VITE_SITE_URL doit être renseignée avant la mise en ligne.
 */
const FALLBACK_SITE_URL = "https://www.peka-training-center.example";

export const env = {
  siteUrl: (import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, ""),
  isSiteUrlConfigured: Boolean(import.meta.env.VITE_SITE_URL),
  googleSiteVerification: import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || "",
  ga4Id: import.meta.env.VITE_GA4_ID || "",
};

/** URL absolue à partir d'un chemin du site. */
export function absoluteUrl(path = "/"): string {
  return `${env.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
