/**
 * Google Analytics 4, chargé UNIQUEMENT après consentement explicite.
 * Inactif tant que VITE_GA4_ID n'est pas renseignée.
 */
import { env } from "./env";

const CONSENT_KEY = "peka-analytics-consent";
export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Stockage indisponible (navigation privée) : le choix vaut pour la visite en cours.
  }
}

export function loadAnalytics(): void {
  if (!env.ga4Id || window.gtag) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(env.ga4Id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag exige l'objet `arguments` d'origine.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", env.ga4Id, { anonymize_ip: true });
}

/** Signale un changement de page (navigation côté client). */
export function trackPageView(path: string): void {
  window.gtag?.("event", "page_view", { page_path: path });
}
