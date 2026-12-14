import { PageIntro } from "~/components/common/PageIntro";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { photos } from "~/data/photos";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pageAlternates } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { MottoSection } from "~/sections/home/MottoSection";
import { PresentationSection } from "~/sections/home/PresentationSection";
import { WhyChooseSection } from "~/sections/home/WhyChooseSection";
import { pageBreadcrumbs } from "~/seo/breadcrumbs";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/AboutPage";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.about;
  return pageMeta({
    locale,
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: pageAlternates("about"),
    image: `/images/photos/${photos.participants.id}.jpg`,
    imageAlt: photos.participants.alt[locale],
    schemas: [breadcrumbSchema(pageBreadcrumbs(locale, "about"))],
  });
};

export default function AboutPage() {
  const { locale, t } = useI18n();
  const page = t.pages.about;

  return (
    <>
      <PageIntro
        breadcrumbs={pageBreadcrumbs(locale, "about")}
        eyebrow={t.nav.about}
        title={
          <>
            {page.title.lead} <span className="text-editorial text-brand-600">{page.title.highlight}</span>
          </>
        }
        intro={page.intro}
      />

      <section aria-label={page.photoLabel} className="py-16 sm:py-24">
        <div className="container-site">
          <figure className="overflow-hidden rounded-[2rem] shadow-lift">
            <ResponsivePhoto
              photo={photos.participants}
              priority
              sizes="(min-width: 1280px) 1200px, 94vw"
              className="aspect-[4/3] sm:aspect-[16/8]"
              imgClassName="object-[center_35%]"
            />
            <figcaption className="sr-only">{photos.participants.caption[locale]}</figcaption>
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
