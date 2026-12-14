import { Link } from "react-router";
import { site } from "~/data/site";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface LogoProps {
  /** Version claire pour fond sombre (pied de page). */
  tone?: "default" | "light";
  className?: string;
}

/** Logo officiel + nom du centre, renvoie vers l'accueil. */
export function Logo({ tone = "default", className }: LogoProps) {
  const { locale, t } = useI18n();
  return (
    <Link to={pagePath("home", locale)} className={cn("group inline-flex items-center gap-3", className)}>
      <img
        src={site.logo.small}
        srcSet={`${site.logo.small} 96w, ${site.logo.medium} 192w`}
        sizes="48px"
        alt=""
        width={48}
        height={48}
        className="size-11 shrink-0 rounded-full bg-white ring-1 ring-black/5 transition-transform duration-300 group-hover:rotate-[-6deg] sm:size-12"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold tracking-tight",
            tone === "light" ? "text-white" : "text-navy-900",
          )}
        >
          PEKA
        </span>{" "}
        <span
          className={cn(
            "mt-1 font-display text-[0.62rem] font-bold tracking-[0.2em] uppercase",
            tone === "light" ? "text-brand-200" : "text-care-600",
          )}
        >
          Training Center
        </span>
        <span className="sr-only"> — {t.common.logoHome}</span>
      </span>
    </Link>
  );
}
