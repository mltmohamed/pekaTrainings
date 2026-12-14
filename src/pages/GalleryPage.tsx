import { EditorialGallery } from "~/components/gallery/EditorialGallery";
import { PageIntro } from "~/components/common/PageIntro";
import { galleryPhotos, photos } from "~/data/photos";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pageAlternates } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { pageBreadcrumbs } from "~/seo/breadcrumbs";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/GalleryPage";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.gallery;
  return pageMeta({
    locale,
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: pageAlternates("gallery"),
    image: `/images/photos/${photos.immobilisation.id}.jpg`,
    imageAlt: photos.immobilisation.alt[locale],
    schemas: [breadcrumbSchema(pageBreadcrumbs(locale, "gallery"))],
  });
};

export default function GalleryPage() {
  const { locale, t } = useI18n();
  const page = t.pages.gallery;

  return (
    <>
      <PageIntro
        breadcrumbs={pageBreadcrumbs(locale, "gallery")}
        eyebrow={t.nav.gallery}
        title={
          <>
            {page.title.lead} <span className="text-editorial text-brand-600">{page.title.highlight}</span>
          </>
        }
        intro={page.intro}
      />
      <section aria-label={page.listLabel} className="py-16 sm:py-24">
        <div className="container-site">
          <EditorialGallery photos={galleryPhotos} />
        </div>
      </section>
      <CommunitySection />
    </>
  );
}
