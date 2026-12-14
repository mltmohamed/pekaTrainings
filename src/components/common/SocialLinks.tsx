import { socialIcons } from "~/components/icons/SocialIcons";
import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface SocialLinksProps {
  /** « light » pour fond sombre (pied de page, bloc coordonnées). */
  tone?: "default" | "light";
  className?: string;
}

/** Liens ronds vers les réseaux sociaux du centre (≥ 44 px pour le tactile). */
export function SocialLinks({ tone = "default", className }: SocialLinksProps) {
  const { t } = useI18n();
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {site.socials.map((social) => {
        const Icon = socialIcons[social.network];
        return (
          <li key={social.network}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full transition-colors",
                tone === "light"
                  ? "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white hover:text-navy-900"
                  : "border border-line bg-white text-navy-900 hover:border-brand-500 hover:text-brand-600",
              )}
            >
              <Icon className="size-[1.15rem]" />
              <span className="sr-only">
                {t.common.socialProfile(site.name, social.label)}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
