import { Menu } from "lucide-react";
import { useCallback, useState } from "react";
import { NavLink } from "react-router";
import { Logo } from "~/components/brand/Logo";
import { LanguageSwitcher } from "~/components/i18n/LanguageSwitcher";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { mainNavigation } from "~/data/navigation";
import { site } from "~/data/site";
import { useScrolled } from "~/hooks/useScrolled";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { MobileMenu } from "./MobileMenu";

/** En-tête collant : logo, navigation, appel à rejoindre la communauté WhatsApp. */
export function Header() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const { locale, t } = useI18n();

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-line bg-white/90 shadow-[0_8px_30px_-18px_rgb(11_37_82/0.35)] backdrop-blur-lg"
          : "border-transparent bg-white",
      )}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label={t.header.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((page) => (
              <li key={page}>
                <NavLink
                  to={pagePath(page, locale)}
                  end={page === "home"}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-4 py-2 font-display text-[0.94rem] font-semibold transition-colors",
                      isActive ? "text-brand-600" : "text-navy-900/80 hover:text-brand-600",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t.nav[page]}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-care-500 transition-transform duration-300",
                          isActive ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={site.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "care", size: "sm" }), "hidden sm:inline-flex")}
          >
            <WhatsAppIcon />
            {t.header.join}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="inline-flex size-12 items-center justify-center rounded-full text-navy-900 transition-colors hover:bg-brand-50 lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
            <span className="sr-only">{t.header.openMenu}</span>
          </button>
        </div>
      </div>
    </header>
    <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
