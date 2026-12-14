import { data } from "react-router";
import { findTraining, findTrainingBySlug, trainingDisplayName, trainings, type Training } from "~/data/trainings";
import { localeFromPath, type Locale } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { trainingAlternates, trainingPath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { OtherTrainings } from "~/sections/trainings/OtherTrainings";
import { PracticalInfoNotice } from "~/sections/trainings/PracticalInfoNotice";
import { TrainingHero } from "~/sections/trainings/TrainingHero";
import { TrainingMarketSection } from "~/sections/trainings/TrainingMarketSection";
import { TrainingSkills } from "~/sections/trainings/TrainingSkills";
import { pageBreadcrumbs } from "~/seo/breadcrumbs";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema, courseSchema } from "~/seo/schemas";
import type { Route } from "./+types/TrainingDetailPage";

/** Exécuté au build : chaque formation devient une page HTML statique dans chaque langue. */
export function loader({ params, request }: Route.LoaderArgs) {
  const locale = localeFromPath(new URL(request.url).pathname);
  const training = findTrainingBySlug(params.slug, locale);
  if (!training) throw data(getMessages(locale).trainingPage.notFound, { status: 404 });
  return { id: training.id };
}

function breadcrumbsFor(training: Training, locale: Locale) {
  return pageBreadcrumbs(locale, "trainings", { name: training.shortLabel[locale], path: trainingPath(training, locale) });
}

export const meta: Route.MetaFunction = ({ loaderData, location }) => {
  const locale = localeFromPath(location.pathname);
  const training = findTraining(loaderData?.id);
  if (!training) return [{ title: getMessages(locale).trainingPage.notFound }];
  const seo = training.seo[locale];
  return pageMeta({
    locale,
    title: seo.title,
    description: seo.description,
    alternates: trainingAlternates(training),
    image: `/images/photos/${training.photo.id}.jpg`,
    imageAlt: training.photo.alt[locale],
    schemas: [courseSchema(training, locale), breadcrumbSchema(breadcrumbsFor(training, locale))],
  });
};

export default function TrainingDetailPage({ loaderData }: Route.ComponentProps) {
  const { locale, t } = useI18n();
  const training = findTraining(loaderData.id)!;
  const others = trainings.filter((item) => item.id !== training.id);

  return (
    <>
      <TrainingHero training={training} breadcrumbs={breadcrumbsFor(training, locale)} />
      <section aria-labelledby={training.skills[locale].length > 0 ? "competences-title" : undefined} className="py-16 sm:py-24">
        <div className="container-site">
          {training.skills[locale].length > 0 && <TrainingSkills training={training} />}
          <PracticalInfoNotice
            className={training.skills[locale].length > 0 ? "mt-14" : undefined}
            whatsappMessage={t.whatsapp.trainingMessage(trainingDisplayName(training, locale))}
          />
        </div>
      </section>
      <TrainingMarketSection training={training} />
      <OtherTrainings trainings={others} />
      <CommunitySection />
    </>
  );
}
