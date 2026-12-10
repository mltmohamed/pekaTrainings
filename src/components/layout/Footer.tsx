import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { EcgLine } from "~/components/brand/EcgLine";
import { Logo } from "~/components/brand/Logo";
import { SocialLinks } from "~/components/common/SocialLinks";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { mainNavigation } from "~/data/navigation";
import { site } from "~/data/site";
import { trainingDisplayName, trainingPath, trainings } from "~/data/trainings";
import { cn } from "~/lib/cn";
import { mailtoLink, telLink } from "~/lib/contact-links";

function FooterTitle({ children }: { children: string }) {
  return <h2 className="font-display text-xs font-bold tracking-[0.2em] text-care-500 uppercase">{children}</h2>;
}

const linkClass = "text-brand-100/80 transition-colors hover:text-white";

/** Pied de page : marque, navigation, formations, coordonnées, communauté. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <EcgLine className="absolute top-0 left-0 h-8 text-white/10" />
      <div className="container-site grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm leading-relaxed text-brand-100/75">
            Centre de formation en santé à Bamako : premiers secours, réanimation et prise en charge
            préhospitalière, pour les apprenants et les professionnels de santé.
          </p>
          <a
            href={site.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "care", size: "sm" }), "mt-7")}
          >
            <WhatsAppIcon />
            Rejoindre le groupe WhatsApp
          </a>
          <p className="mt-8 font-display text-xs font-bold tracking-[0.2em] text-care-500 uppercase">Suivez-nous</p>
          <SocialLinks tone="light" className="mt-3" />
        </div>

        <nav aria-label="Navigation du pied de page" className="lg:col-span-2">
          <FooterTitle>Navigation</FooterTitle>
          <ul className="mt-5 space-y-3">
            {mainNavigation.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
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
                <Link to={trainingPath(training)} className={linkClass}>
                  {trainingDisplayName(training)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <FooterTitle>Coordonnées</FooterTitle>
          <address className="mt-5 space-y-4 not-italic">
            <p className="flex gap-3 text-brand-100/80">
              <MapPin className="mt-0.5 size-4 shrink-0 text-care-500" aria-hidden="true" />
              {site.address.full}
            </p>
            <ul className="space-y-2">
              {site.phones.map((phone) => (
                <li key={phone.e164} className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-care-500" aria-hidden="true" />
                  <a href={telLink(phone)} className={linkClass}>
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-care-500" aria-hidden="true" />
              <a href={mailtoLink()} className={cn(linkClass, "break-all")}>
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 pt-6 pb-24 text-sm text-brand-100/60 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6 lg:pr-28">
          <p>© {site.name} — Se former • Sauver • Servir.</p>
          <p>Baco Djicoroni ACI · Bamako · Mali</p>
        </div>
      </div>
    </footer>
  );
}
