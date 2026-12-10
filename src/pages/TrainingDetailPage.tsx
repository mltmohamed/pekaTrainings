import { data } from "react-router";
import { findTraining, trainingDisplayName, trainingPath, trainings } from "~/data/trainings";
import { trainingInquiryMessage } from "~/lib/contact-links";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { OtherTrainings } from "~/sections/trainings/OtherTrainings";
import { PracticalInfoNotice } from "~/sections/trainings/PracticalInfoNotice";
import { TrainingHero } from "~/sections/trainings/TrainingHero";
import { TrainingSkills } from "~/sections/trainings/TrainingSkills";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema, courseSchema } from "~/seo/schemas";
import type { Route } from "./+types/TrainingDetailPage";

/** Exécuté au build : chaque formation devient une page HTML statique. */
export function loader({ params }: Route.LoaderArgs) {
  const training = findTraining(params.slug);
  if (!training) throw data("Formation introuvable", { status: 404 });
  return { slug: training.slug };
}

function breadcrumbsFor(slug: string) {
  const training = findTraining(slug)!;
  return [
    { name: "Accueil", path: "/" },
    { name: "Nos formations", path: "/formations" },
    { name: training.shortLabel, path: trainingPath(training) },
  ];
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const training = findTraining(loaderData?.slug);
  if (!training) return [{ title: "Formation introuvable" }];
  return pageMeta({
    title: training.seo.title,
    description: training.seo.description,
    path: trainingPath(training),
    image: `/images/photos/${training.photo.id}.jpg`,
    imageAlt: training.photo.alt,
    schemas: [courseSchema(training), breadcrumbSchema(breadcrumbsFor(training.slug))],
  });
};

export default function TrainingDetailPage({ loaderData }: Route.ComponentProps) {
  const training = findTraining(loaderData.slug)!;
  const others = trainings.filter((item) => item.slug !== training.slug);

  return (
    <>
      <TrainingHero training={training} breadcrumbs={breadcrumbsFor(training.slug)} />
      <section aria-labelledby="competences-title" className="py-16 sm:py-24">
        <div className="container-site">
          <TrainingSkills training={training} />
          <PracticalInfoNotice
            className="mt-14"
            whatsappMessage={trainingInquiryMessage(trainingDisplayName(training))}
          />
        </div>
      </section>
      <OtherTrainings trainings={others} />
      <CommunitySection />
    </>
  );
}
