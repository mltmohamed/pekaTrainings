import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { EcgLine } from "~/components/brand/EcgLine";
import { cn } from "~/lib/cn";
import { ContactDetails } from "./ContactDetails";
import { ContactForm } from "./ContactForm";

interface ContactSectionProps {
  /** Masque le titre de section (la page Contact a déjà son propre H1). */
  showHeading?: boolean;
}

/** Bloc contact : coordonnées sur fond bleu nuit + formulaire de demande. */
export function ContactSection({ showHeading = true }: ContactSectionProps) {
  const SubHeading = showHeading ? "h3" : "h2";
  return (
    <section aria-labelledby={showHeading ? "contact-title" : undefined} aria-label={showHeading ? undefined : "Nous contacter"} className="bg-brand-50 py-20 sm:py-28">
      <div className="container-site">
        {showHeading && (
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title={
              <>
                Une question sur une formation ? <span className="text-editorial text-brand-600">Parlons-en.</span>
              </>
            }
            intro="Appelez-nous, écrivez-nous ou envoyez votre demande via le formulaire : l'équipe vous répond pour les dates, les conditions et les inscriptions."
          />
        )}

        <div className={cn("grid overflow-hidden rounded-[2rem] bg-white shadow-lift lg:grid-cols-12", showHeading && "mt-14")}>
          <Reveal className="relative overflow-hidden bg-navy-950 p-7 sm:p-10 lg:col-span-5">
            <EcgLine className="absolute right-0 bottom-2 left-0 h-10 text-white/10" />
            <div className="relative">
              <SubHeading className="font-display text-2xl font-extrabold text-white">Coordonnées</SubHeading>
              <p className="mt-2 mb-8 text-brand-100/75">Centre de formation en santé à Bamako.</p>
              <ContactDetails />
            </div>
          </Reveal>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <SubHeading className="mb-6 font-display text-2xl font-extrabold">Demande d'informations</SubHeading>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
