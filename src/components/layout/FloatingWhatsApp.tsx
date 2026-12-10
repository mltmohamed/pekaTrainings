import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { whatsappLink } from "~/lib/contact-links";

const GREETING = "Bonjour PEKA TRAINING CENTER, je souhaite avoir des informations sur vos formations.";

/** Bouton flottant discret : message WhatsApp direct au centre. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(GREETING)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-care-600 text-white shadow-lift ring-4 ring-white/70 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-care-700 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">Écrire à PEKA TRAINING CENTER sur WhatsApp</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-navy-900 px-3 py-1.5 font-display text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
      >
        Une question ? Écrivez-nous
      </span>
    </a>
  );
}
