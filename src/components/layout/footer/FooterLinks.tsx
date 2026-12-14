import { Link } from "react-router";
import { mainNavigation } from "~/data/navigation";
import { trainingDisplayName, trainings } from "~/data/trainings";
import { pagePath, trainingPath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { FooterTitle, footerLinkClass } from "./FooterTitle";

/** Colonnes de liens : pages du site et formations. */
export function FooterLinks() {
  const { locale, t } = useI18n();
  return (
    <>
      <nav aria-label={t.footer.navLabel} className="lg:col-span-2">
        <FooterTitle>{t.footer.navTitle}</FooterTitle>
        <ul className="mt-5 space-y-3">
          {mainNavigation.map((page) => (
            <li key={page}>
              <Link to={pagePath(page, locale)} className={footerLinkClass}>
                {t.nav[page]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="lg:col-span-3">
        <FooterTitle>{t.footer.trainingsTitle}</FooterTitle>
        <ul className="mt-5 space-y-3">
          {trainings.map((training) => (
            <li key={training.id}>
              <Link to={trainingPath(training, locale)} className={footerLinkClass}>
                {trainingDisplayName(training, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
