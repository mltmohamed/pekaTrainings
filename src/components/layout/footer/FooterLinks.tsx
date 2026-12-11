import { Link } from "react-router";
import { mainNavigation } from "~/data/navigation";
import { trainingDisplayName, trainingPath, trainings } from "~/data/trainings";
import { FooterTitle, footerLinkClass } from "./FooterTitle";

/** Colonnes de liens : pages du site et formations. */
export function FooterLinks() {
  return (
    <>
      <nav aria-label="Navigation du pied de page" className="lg:col-span-2">
        <FooterTitle>Navigation</FooterTitle>
        <ul className="mt-5 space-y-3">
          {mainNavigation.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={footerLinkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="lg:col-span-3">
        <FooterTitle>Formations</FooterTitle>
        <ul className="mt-5 space-y-3">
          {trainings.map((training) => (
            <li key={training.slug}>
              <Link to={trainingPath(training)} className={footerLinkClass}>
                {trainingDisplayName(training)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
