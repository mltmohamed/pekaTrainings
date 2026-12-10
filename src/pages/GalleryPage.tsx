import { EditorialGallery } from "~/components/gallery/EditorialGallery";
import { PageIntro } from "~/components/common/PageIntro";
import { galleryPhotos, photos } from "~/data/photos";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/GalleryPage";

const BREADCRUMBS = [
  { name: "Accueil", path: "/" },
  { name: "Galerie", path: "/galerie" },
];

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: "Galerie — Nos formations en images",
    description:
      "Photos des séances de formation de PEKA TRAINING CENTER à Bamako : réanimation cardio-pulmonaire, défibrillation, immobilisation et premiers secours.",
    path: "/galerie",
    image: `/images/photos/${photos.immobilisation.id}.jpg`,
    imageAlt: photos.immobilisation.alt,
    schemas: [breadcrumbSchema(BREADCRUMBS)],
  });

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={BREADCRUMBS}
        eyebrow="Galerie"
        title={
          <>
            Nos formations <span className="text-editorial text-brand-600">en images.</span>
          </>
        }
        intro="Des photos prises pendant les séances du centre : gestes de réanimation, défibrillation, immobilisation des traumatisés, désobstruction des voies aériennes et temps d'échange. Touchez une photo pour l'agrandir."
      />
      <section aria-label="Photos des formations" className="py-16 sm:py-24">
        <div className="container-site">
          <EditorialGallery photos={galleryPhotos} />
        </div>
      </section>
      <CommunitySection />
    </>
  );
}
