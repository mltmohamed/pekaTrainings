import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { loadAnalytics, readConsent, saveConsent, trackPageView, type ConsentChoice } from "~/lib/analytics";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { env } from "~/lib/env";

/**
 * Bandeau de consentement à la mesure d'audience.
 * N'apparaît que si un identifiant GA4 est configuré.
 */
export function AnalyticsConsent() {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState<ConsentChoice | null | "unknown">("unknown");
  const isFirstPage = useRef(true);
  const { t } = useI18n();

  useEffect(() => {
    if (!env.ga4Id) return;
    const stored = readConsent();
    setChoice(stored);
    if (stored === "granted") loadAnalytics();
  }, []);

  // GA4 compte la première page au chargement ; les suivantes sont signalées ici.
  useEffect(() => {
    if (isFirstPage.current) {
      isFirstPage.current = false;
      return;
    }
    if (choice === "granted") trackPageView(pathname);
  }, [pathname, choice]);

  if (!env.ga4Id || choice !== null) return null;

  const decide = (value: ConsentChoice) => {
    saveConsent(value);
    setChoice(value);
    if (value === "granted") loadAnalytics();
  };

  return (
    <div
      role="region"
      aria-label={t.consent.label}
      className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-lift sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-muted">
        {t.consent.text}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => decide("granted")} className={buttonVariants({ size: "sm" })}>
          {t.consent.accept}
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          {t.consent.refuse}
        </button>
      </div>
    </div>
  );
}
