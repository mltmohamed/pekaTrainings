import { PageIntro } from "~/components/common/PageIntro";
import { site } from "~/data/site";
import { ContactSection } from "~/sections/contact/ContactSection";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/ContactPage";

const BREADCRUMBS = [
  { name: "Accueil", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: "Contact et inscriptions — PEKA TRAINING CENTER Bamako",
    description: `Contactez PEKA TRAINING CENTER à ${site.address.full} : téléphone, WhatsApp, e-mail et formulaire de demande d'informations sur les formations.`,
    path: "/contact",
    schemas: [breadcrumbSchema(BREADCRUMBS)],
  });

export default function ContactPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={BREADCRUMBS}
        eyebrow="Contact"
        title={
          <>
            Parlons de <span className="text-editorial text-brand-600">votre formation.</span>
          </>
        }
        intro="Une question sur un programme, les prochaines sessions ou une inscription ? Appelez-nous, écrivez-nous sur WhatsApp ou remplissez le formulaire."
      />
      <ContactSection showHeading={false} />
      <div className="bg-brand-50">
        <CommunitySection />
      </div>
    </>
  );
}
