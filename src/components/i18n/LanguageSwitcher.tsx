import { Link, useLocation } from "react-router";
import { LOCALES, localeInfo } from "~/i18n/config";
import { translatePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface LanguageSwitcherProps {
  className?: string;
}

/**
 * Sélecteur FR | EN : renvoie vers la même page dans l'autre langue.
 * Codes de langue écrits en toutes lettres (pas de drapeaux : une langue n'est pas un pays).
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { pathname } = useLocation();
  const { locale: current, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className={cn("inline-flex items-center rounded-full border border-line bg-white p-1", className)}
    >
      {LOCALES.map((locale) => {
        const info = localeInfo[locale];
        const active = locale === current;
        return (
          <Link
            key={locale}
            to={translatePath(pathname, locale)}
            hrefLang={info.htmlLang}
            lang={info.htmlLang}
            aria-current={active ? "true" : undefined}
            aria-label={active ? info.nativeName : info.switchLabel}
            className={cn(
              "inline-flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 font-display text-xs font-bold tracking-[0.08em] transition-colors",
              active ? "bg-navy-900 text-white" : "text-navy-900/70 hover:bg-brand-50 hover:text-brand-600",
            )}
          >
            {info.shortLabel}
          </Link>
        );
      })}
    </div>
  );
}
