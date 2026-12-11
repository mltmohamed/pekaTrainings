import { PageIntro } from "~/components/common/PageIntro";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { photos } from "~/data/photos";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { MottoSection } from "~/sections/home/MottoSection";
import { PresentationSection } from "~/sections/home/PresentationSection";
import { WhyChooseSection } from "~/sections/home/WhyChooseSection";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/AboutPage";

const BREADCRUMBS = [
  { name: "Accueil", path: "/" },
  { name: "À propos", path: "/a-propos" },
];

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: "À propos — Centre de formation aux urgences à Bamako",
    description:
      "PEKA TRAINING CENTER, centre de formation en santé à Baco Djicoroni ACI, Bamako : secourisme, réanimation et prise en charge préhospitalière. Peka Pharma, plus proche de vous.",
    path: "/a-propos",
    image: `/images/photos/${photos.participants.id}.jpg`,
    imageAlt: photos.participants.alt,
    schemas: [breadcrumbSchema(BREADCRUMBS)],
  });

export default function AboutPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={BREADCRUMBS}
        eyebrow="À propos"
        title={
          <>
            Transmettre les gestes <span className="text-editorial text-brand-600">qui sauvent.</span>
          </>
        }
        intro="Basé à Baco Djicoroni ACI, à Bamako, PEKA TRAINING CENTER s'engage à transmettre des connaissances utiles, à renforcer la pratique et à contribuer à une meilleure réponse face aux urgences."
      />

      <section aria-label="Photo des participants" className="py-16 sm:py-24">
        <div className="container-site">
          <figure className="overflow-hidden rounded-[2rem] shadow-lift">
            <ResponsivePhoto
              photo={photos.participants}
              priority
              sizes="(min-width: 1280px) 1200px, 94vw"
              className="aspect-[4/3] sm:aspect-[16/8]"
              imgClassName="object-[center_35%]"
            />
            <figcaption className="sr-only">{photos.participants.caption}</figcaption>
          </figure>
        </div>
      </section>

      <PresentationSection showAboutLink={false} />
      <WhyChooseSection />
      <MottoSection />
      <div className="pt-20 sm:pt-28">
        <CommunitySection />
      </div>
    </>
  );
}
