import { CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/common/Reveal";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/cn";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { whatsappLink } from "~/lib/contact-links";
import { CONTACT_FORM_ANCHOR } from "./contact-path";

interface PracticalInfoNoticeProps {
  /** Message WhatsApp pré-rempli (formation précise) ; par défaut, demande de dates et conditions. */
  whatsappMessage?: string;
  className?: string;
}

/**
 * Informations pratiques : durées, dates, tarifs et prérequis ne sont pas publiés
 * tant que le centre ne les a pas communiqués — ils sont donnés sur demande.
 */
export function PracticalInfoNotice({ whatsappMessage, className }: PracticalInfoNoticeProps) {
  const { locale, t } = useI18n();
  const labels = t.practicalInfo;
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 rounded-[1.5rem] border border-brand-100 bg-brand-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-soft">
          <CalendarDays className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-lg font-bold text-navy-900">{labels.title}</p>
          <p className="mt-1 max-w-xl leading-relaxed text-muted">
            {labels.text}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink(whatsappMessage ?? t.whatsapp.scheduleMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "care" })}
        >
          <WhatsAppIcon />
          {labels.whatsapp}
        </a>
        <Link to={`${pagePath("contact", locale)}#${CONTACT_FORM_ANCHOR}`} className={buttonVariants({ variant: "outline" })}>
          {labels.form}
        </Link>
      </div>
    </Reveal>
  );
}
