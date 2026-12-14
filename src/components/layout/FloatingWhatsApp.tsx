import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { useI18n } from "~/i18n/useI18n";
import { whatsappLink } from "~/lib/contact-links";

/** Bouton flottant discret : message WhatsApp direct au centre. */
export function FloatingWhatsApp() {
  const { t } = useI18n();
  return (
    <a
      href={whatsappLink(t.whatsapp.generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-care-600 text-white shadow-lift ring-4 ring-white/70 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-care-700 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">{t.whatsapp.floatingLabel}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-navy-900 px-3 py-1.5 font-display text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
      >
        {t.whatsapp.floatingTooltip}
      </span>
    </a>
  );
}
