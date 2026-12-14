import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { mailtoLink, telLink, whatsappLink } from "~/lib/contact-links";
import { FooterTitle, footerIconClass, footerLinkClass } from "./FooterTitle";

/** Colonne coordonnées : téléphones alignés, e-mail, adresse. */
export function FooterContact() {
  const { t } = useI18n();
  return (
    <div className="lg:col-span-4">
      <FooterTitle>{t.footer.contactTitle}</FooterTitle>
      <address className="mt-5 space-y-4 not-italic">
        <ul className="space-y-3">
          {site.phones.map((phone) => (
            <li key={phone.e164} className="flex items-center gap-3">
              <span className={footerIconClass}>
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <a
                href={telLink(phone)}
                className={cn(footerLinkClass, "font-semibold whitespace-nowrap text-white tabular-nums")}
              >
                {phone.display}
              </a>
              {phone.whatsapp && (
                <a
                  href={whatsappLink(undefined, phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-care-600 text-white transition-colors hover:bg-care-700"
                >
                  <WhatsAppIcon className="size-4" />
                  <span className="sr-only">{t.footer.whatsappAt(phone.display)}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-3">
          <span className={footerIconClass}>
            <Mail className="size-4" aria-hidden="true" />
          </span>
          <a href={mailtoLink()} className={cn(footerLinkClass, "min-w-0 [overflow-wrap:anywhere]")}>
            {site.email}
          </a>
        </p>
        <div className="flex gap-3">
          <span className={footerIconClass}>
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          <div className="pt-1.5 text-brand-100/80">
            <p>{site.address.full}</p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-sm text-care-500 hover:text-white"
            >
              {t.footer.maps}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </address>
    </div>
  );
}
