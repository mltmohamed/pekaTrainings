import { PageIntro } from "~/components/common/PageIntro";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { TrainingsGrid } from "~/sections/trainings/TrainingsGrid";
import { PracticalInfoNotice } from "~/sections/trainings/PracticalInfoNotice";
import { pageMeta } from "~/seo/meta";
import { preloadPhoto } from "~/seo/preload";
import { breadcrumbSchema } from "~/seo/schemas";
import { trainings } from "~/data/trainings";
import type { Route } from "./+types/TrainingsPage";

const BREADCRUMBS = [
  { name: "Accueil", path: "/" },
  { name: "Nos formations", path: "/formations" },
];

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: "Formations BLS, ACLS, PHTLS et premiers secours à Bamako",
    description:
      "Découvrez les formations de PEKA TRAINING CENTER à Bamako : BLS (réanimation cardio-pulmonaire), ACLS, PHTLS (prise en charge préhospitalière) et First Aid Level 1 (premiers secours).",
    path: "/formations",
    schemas: [breadcrumbSchema(BREADCRUMBS)],
  });

/** Photo de la première carte (LCP sur mobile). */
export const links: Route.LinksFunction = () => [
  preloadPhoto(trainings[0].photo, "(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"),
];

export default function TrainingsPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={BREADCRUMBS}
        eyebrow="Nos formations"
        title={
          <>
            Des formations pour agir <span className="text-editorial text-brand-600">quand chaque minute compte.</span>
          </>
        }
        intro="Secourisme, réanimation cardio-pulmonaire et prise en charge préhospitalière : quatre programmes théoriques et pratiques proposés à Bamako, pour les apprenants comme pour les professionnels de santé."
      />
      <section aria-label="Liste des formations" className="py-16 sm:py-24">
        <div className="container-site">
          <TrainingsGrid headingLevel="h2" aboveTheFold />
          <PracticalInfoNotice className="mt-14" />
        </div>
      </section>
      <CommunitySection />
    </>
  );
}
