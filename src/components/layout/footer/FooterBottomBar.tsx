import { ArrowUp } from "lucide-react";
import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";

function scrollToTop() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

/** Barre finale : droits et retour en haut de page. */
export function FooterBottomBar() {
  const { t } = useI18n();
  return (
    <div className="border-t border-white/10">
      {/* Marges basse et droite : laissent la place au bouton WhatsApp flottant. */}
      <div className="container-site flex flex-col gap-4 pt-6 pb-24 text-sm text-brand-100/60 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6 lg:pr-28">
        <p>
          © {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 self-start font-semibold text-brand-100/80 transition-colors hover:text-white sm:self-auto"
        >
          {t.footer.backToTop}
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
