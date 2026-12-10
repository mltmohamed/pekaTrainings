import { Outlet, useLocation } from "react-router";
import { AnalyticsConsent } from "~/components/consent/AnalyticsConsent";
import { FloatingWhatsApp } from "~/components/layout/FloatingWhatsApp";
import { Footer } from "~/components/layout/Footer";
import { Header } from "~/components/layout/Header";
import { useRevealOnScroll } from "~/hooks/useRevealOnScroll";

/** Gabarit commun : lien d'évitement, en-tête, contenu, pied de page, actions flottantes. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  useRevealOnScroll(pathname);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 rounded-full bg-navy-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AnalyticsConsent />
    </>
  );
}
