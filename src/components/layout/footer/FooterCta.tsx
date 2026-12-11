import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { whatsappContact } from "~/data/site";
import { whatsappLink } from "~/lib/contact-links";

/** Bandeau d'appel à l'action en tête du pied de page. */
export function FooterCta() {
  return (
    <div className="container-site pt-16">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(120deg,var(--color-brand-600),var(--color-navy-900))] px-6 py-9 ring-1 ring-white/10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-11">
        <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full bg-care-500/25 blur-3xl" />
        <div className="relative max-w-xl">
          <h2 className="text-2xl leading-tight font-extrabold text-white sm:text-3xl">Une question sur nos formations ?</h2>
          <p className="mt-3 leading-relaxed text-brand-100/85">
            Dates, inscription, formation de groupe : écrivez-nous ou appelez le {whatsappContact.display}.
          </p>
        </div>
        <div className="relative mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
          <Link to="/contact" className={buttonVariants({ variant: "light", size: "lg" })}>
            Demander des informations
            <ArrowRight aria-hidden="true" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "care", size: "lg" })}>
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
