import { CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/common/Reveal";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/cn";
import { whatsappLink } from "~/lib/contact-links";

interface PracticalInfoNoticeProps {
  /** Message WhatsApp pré-rempli (formation précise ou demande générale). */
  whatsappMessage?: string;
  className?: string;
}

const DEFAULT_MESSAGE = "Bonjour PEKA TRAINING CENTER, je souhaite connaître les prochaines dates et les conditions d'inscription.";

/**
 * Informations pratiques : durées, dates, tarifs et prérequis ne sont pas publiés
 * tant que le centre ne les a pas communiqués — ils sont donnés sur demande.
 */
export function PracticalInfoNotice({ whatsappMessage = DEFAULT_MESSAGE, className }: PracticalInfoNoticeProps) {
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
          <p className="font-display text-lg font-bold text-navy-900">Dates, durée, tarifs et conditions d'inscription</p>
          <p className="mt-1 max-w-xl leading-relaxed text-muted">
            Ces informations vous sont communiquées sur demande, en fonction des prochaines sessions.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "care" })}
        >
          <WhatsAppIcon />
          Demander sur WhatsApp
        </a>
        <Link to="/contact#formulaire" className={buttonVariants({ variant: "outline" })}>
          Formulaire de contact
        </Link>
      </div>
    </Reveal>
  );
}
