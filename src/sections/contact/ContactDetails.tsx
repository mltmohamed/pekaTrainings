import { ArrowUpRight, Mail, MapPin, Phone, Share2 } from "lucide-react";
import type { ReactNode } from "react";
import { SocialLinks } from "~/components/common/SocialLinks";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";
import { mailtoLink, telLink, whatsappLink } from "~/lib/contact-links";

function DetailBlock({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-t border-white/10 py-6 first:border-t-0 first:pt-0">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-care-500">{icon}</span>
      <div className="min-w-0">
        <p className="font-display text-xs font-bold tracking-[0.18em] text-brand-200 uppercase">{title}</p>
        <div className="mt-2 text-white">{children}</div>
      </div>
    </div>
  );
}

const linkClass = "underline-offset-4 transition-colors hover:text-care-500 hover:underline";

/** Coordonnées cliquables : adresse, téléphones, e-mail, WhatsApp. */
export function ContactDetails() {
  const { t } = useI18n();
  const labels = t.contactDetails;
  return (
    <address className="not-italic">
      <DetailBlock icon={<MapPin className="size-5" aria-hidden="true" />} title={labels.address}>
        <p className="text-lg font-semibold">{site.address.full}</p>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-sm text-brand-200 hover:text-white"
        >
          {labels.maps}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </DetailBlock>

      <DetailBlock icon={<Phone className="size-5" aria-hidden="true" />} title={labels.phones}>
        <ul className="space-y-3">
          {site.phones.map((phone) => (
            <li key={phone.e164} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <a href={telLink(phone)} className={`${linkClass} text-lg font-semibold whitespace-nowrap tabular-nums`}>
                {phone.display}
              </a>
              {phone.whatsapp && (
                <a
                  href={whatsappLink(undefined, phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-care-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-care-700"
                >
                  <WhatsAppIcon className="size-3.5" />
                  WhatsApp
                </a>
              )}
            </li>
          ))}
        </ul>
      </DetailBlock>

      <DetailBlock icon={<Mail className="size-5" aria-hidden="true" />} title={labels.email}>
        <a href={mailtoLink()} className={`${linkClass} text-[0.95rem] font-semibold [overflow-wrap:anywhere] sm:text-lg`}>
          {site.email}
        </a>
      </DetailBlock>

      <DetailBlock icon={<Share2 className="size-5" aria-hidden="true" />} title={labels.socials}>
        <SocialLinks tone="light" />
      </DetailBlock>
    </address>
  );
}
