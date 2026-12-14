import { PageIntro } from "~/components/common/PageIntro";
import { trainings } from "~/data/trainings";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pageAlternates } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { PracticalInfoNotice } from "~/sections/trainings/PracticalInfoNotice";
import { TrainingsGrid } from "~/sections/trainings/TrainingsGrid";
import { pageBreadcrumbs } from "~/seo/breadcrumbs";
import { pageMeta } from "~/seo/meta";
import { preloadPhoto } from "~/seo/preload";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/TrainingsPage";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.trainings;
  return pageMeta({
    locale,
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: pageAlternates("trainings"),
    schemas: [breadcrumbSchema(pageBreadcrumbs(locale, "trainings"))],
  });
};

/** Photo de la première carte (LCP sur mobile). */
export const links: Route.LinksFunction = () => [
  preloadPhoto(trainings[0].photo, "(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"),
];

export default function TrainingsPage() {
  const { locale, t } = useI18n();
  const page = t.pages.trainings;

  return (
    <>
      <PageIntro
        breadcrumbs={pageBreadcrumbs(locale, "trainings")}
        eyebrow={t.nav.trainings}
        title={
          <>
            {page.title.lead} <span className="text-editorial text-brand-600">{page.title.highlight}</span>
          </>
        }
        intro={page.intro}
      />
      <section aria-label={page.listLabel} className="py-16 sm:py-24">
        <div className="container-site">
          <TrainingsGrid headingLevel="h2" aboveTheFold />
          <PracticalInfoNotice className="mt-14" />
        </div>
      </section>
      <CommunitySection />
    </>
  );
}
