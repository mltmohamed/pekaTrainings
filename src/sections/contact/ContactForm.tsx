import { CheckCircle2, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { site, whatsappContact } from "~/data/site";
import { findTrainingBySlug } from "~/data/trainings";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { inquiryLink, type Inquiry, type InquiryChannel } from "~/lib/inquiry";
import { CONTACT_FORM_ANCHOR, TRAINING_QUERY_PARAM } from "~/sections/trainings/contact-path";
import { FormField, fieldClassName } from "./FormField";
import { TrainingChoice } from "./TrainingChoice";

const EMPTY_INQUIRY: Inquiry = { fullName: "", phone: "", email: "", trainingIds: [], message: "" };

/**
 * Formulaire de demande d'informations.
 * Fonctionnel sans serveur : la demande est rédigée puis ouverte dans WhatsApp ou la messagerie.
 */
export function ContactForm() {
  const [searchParams] = useSearchParams();
  const [inquiry, setInquiry] = useState<Inquiry>(EMPTY_INQUIRY);
  const [sentVia, setSentVia] = useState<InquiryChannel | null>(null);
  const { locale, t } = useI18n();
  const labels = t.contactForm;
  const confirmations: Record<InquiryChannel, string> = {
    whatsapp: labels.confirmWhatsapp(whatsappContact.display),
    email: labels.confirmEmail(site.email),
  };

  // Présélection de la formation depuis « Demander des informations » (?formation=bls, ?training=bls).
  useEffect(() => {
    const training = findTrainingBySlug(searchParams.get(TRAINING_QUERY_PARAM[locale]) ?? undefined, locale);
    if (training) setInquiry((current) => ({ ...current, trainingIds: [training.id] }));
  }, [searchParams, locale]);

  const update = <Field extends keyof Inquiry>(field: Field) => (value: Inquiry[Field]) => {
    setInquiry((current) => ({ ...current, [field]: value }));
    setSentVia(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: InquiryChannel = submitter?.value === "email" ? "email" : "whatsapp";
    const link = inquiryLink(trimmed(inquiry), channel, locale);

    if (channel === "whatsapp") window.open(link, "_blank", "noopener,noreferrer");
    else window.location.href = link;
    setSentVia(channel);
  };

  return (
    <form id={CONTACT_FORM_ANCHOR} onSubmit={handleSubmit} className="scroll-mt-28" aria-describedby="form-help">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label={labels.fullName} htmlFor="fullName" required>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            minLength={2}
            value={inquiry.fullName}
            onChange={(event) => update("fullName")(event.target.value)}
            className={fieldClassName}
          />
        </FormField>
        <FormField label={labels.phone} htmlFor="phone" required>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            pattern="[+0-9 ().-]{8,20}"
            title={labels.phoneTitle}
            placeholder="+223 …"
            value={inquiry.phone}
            onChange={(event) => update("phone")(event.target.value)}
            className={fieldClassName}
          />
        </FormField>
        <FormField label={labels.email} htmlFor="email" hint={labels.optional} className="sm:col-span-2">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={inquiry.email}
            onChange={(event) => update("email")(event.target.value)}
            className={fieldClassName}
          />
        </FormField>
        <TrainingChoice selected={inquiry.trainingIds} onChange={update("trainingIds")} className="sm:col-span-2" />
        <FormField label={labels.message} htmlFor="message" hint={labels.optional} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={1500}
            placeholder={labels.messagePlaceholder}
            value={inquiry.message}
            onChange={(event) => update("message")(event.target.value)}
            className={cn(fieldClassName, "min-h-32 resize-y py-3")}
          />
        </FormField>
      </div>

      <p id="form-help" className="mt-5 text-sm leading-relaxed text-muted">
        {labels.help}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" name="channel" value="whatsapp" className={buttonVariants({ variant: "care", size: "lg" })}>
          <WhatsAppIcon />
          {labels.sendWhatsapp}
        </button>
        <button type="submit" name="channel" value="email" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <Mail aria-hidden="true" />
          {labels.sendEmail}
        </button>
      </div>

      <div aria-live="polite" className="mt-5">
        {sentVia && (
          <p className="flex gap-3 rounded-2xl bg-care-100 p-4 text-sm leading-relaxed text-care-700">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {confirmations[sentVia]}
          </p>
        )}
      </div>
    </form>
  );
}

function trimmed(inquiry: Inquiry): Inquiry {
  return {
    fullName: inquiry.fullName.trim(),
    phone: inquiry.phone.trim(),
    email: inquiry.email.trim(),
    trainingIds: inquiry.trainingIds,
    message: inquiry.message.trim(),
  };
}
