import { useLocation } from "react-router";
import { EcgLine } from "~/components/brand/EcgLine";
import { Logo } from "~/components/brand/Logo";
import { SocialLinks } from "~/components/common/SocialLinks";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { site } from "~/data/site";
import { LOCALES } from "~/i18n/config";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { FooterBottomBar } from "./footer/FooterBottomBar";
import { FooterContact } from "./footer/FooterContact";
import { FooterCta } from "./footer/FooterCta";
import { FooterLinks } from "./footer/FooterLinks";

/** Pages qui ont déjà leur propre appel à l'action juste avant le pied de page. */
const PAGES_WITHOUT_CTA = new Set(
  LOCALES.flatMap((locale) => [pagePath("home", locale), pagePath("contact", locale)]),
);

/** Pied de page : appel à l'action, marque, liens, coordonnées, barre finale. */
export function Footer() {
  const { pathname } = useLocation();
  const { locale, t } = useI18n();
  const showCta = !PAGES_WITHOUT_CTA.has(pathname.replace(/\/$/, "") || "/");

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <EcgLine className="absolute top-0 left-0 h-8 text-white/10" />
      {showCta && <FooterCta />}

      <div className="container-site grid gap-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-3">
          <Logo tone="light" />
          <p className="mt-5 font-serif text-2xl leading-snug text-care-500 italic">{site.motto[locale]}.</p>
          <p className="mt-4 max-w-sm leading-relaxed text-brand-100/75">
            {t.footer.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <SocialLinks tone="light" />
            <a
              href={site.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold ring-1 ring-white/15 transition-colors hover:bg-care-600"
            >
              <WhatsAppIcon className="size-4" />
              {t.footer.whatsappGroup}
            </a>
          </div>
        </div>

        <FooterLinks />
        <FooterContact />
      </div>

      <FooterBottomBar />
    </footer>
  );
}
