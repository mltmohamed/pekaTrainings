import { ArrowRight, Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import { Logo } from "~/components/brand/Logo";
import { MottoInline } from "~/components/brand/MottoInline";
import { LanguageSwitcher } from "~/components/i18n/LanguageSwitcher";
import { SocialLinks } from "~/components/common/SocialLinks";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { mainNavigation } from "~/data/navigation";
import { site, whatsappContact } from "~/data/site";
import { useBodyScrollLock } from "~/hooks/useBodyScrollLock";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { telLink } from "~/lib/contact-links";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Menu plein écran pour mobile et tablette. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { pathname } = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(open);
  const { locale, t } = useI18n();

  // Fermeture au changement de page.
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Échap pour fermer + focus sur le bouton de fermeture.
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label={t.mobileMenu.label}
      inert={!open}
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-white transition-[opacity,visibility] duration-300 lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div className="container-site flex h-[4.5rem] shrink-0 items-center justify-between">
        <Logo />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex size-12 items-center justify-center rounded-full text-navy-900 hover:bg-brand-50"
        >
          <X className="size-6" aria-hidden="true" />
          <span className="sr-only">{t.mobileMenu.close}</span>
        </button>
      </div>

      <nav aria-label={t.mobileMenu.navLabel} className="container-site flex-1 overflow-y-auto pt-6">
        <ul className="divide-y divide-line border-y border-line">
          {mainNavigation.map((page, index) => (
            <li
              key={page}
              className={cn(
                "transition-[opacity,transform] duration-500 motion-reduce:transition-none",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
              style={{ transitionDelay: open ? `${80 + index * 50}ms` : "0ms" }}
            >
              <NavLink
                to={pagePath(page, locale)}
                end={page === "home"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between py-4 font-display text-2xl font-bold",
                    isActive ? "text-brand-600" : "text-navy-900",
                  )
                }
              >
                {t.nav[page]}
                <ArrowRight className="size-5 text-brand-200" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site shrink-0 space-y-3 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <a
          href={site.whatsappGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "care", size: "lg" }), "w-full")}
        >
          <WhatsAppIcon />
          {t.mobileMenu.joinCommunity}
        </a>
        <a href={telLink(whatsappContact)} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
          <Phone aria-hidden="true" />
          {t.mobileMenu.call(whatsappContact.display)}
        </a>
        <div className="flex flex-col items-center gap-3 pt-2">
          <LanguageSwitcher />
          <SocialLinks />
          <MottoInline className="text-muted" />
        </div>
      </div>
    </div>
  );
}
