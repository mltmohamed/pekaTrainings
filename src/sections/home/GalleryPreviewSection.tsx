import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { GalleryTile } from "~/components/gallery/GalleryTile";
import { Lightbox } from "~/components/gallery/Lightbox";
import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { buttonVariants } from "~/components/ui/button";
import { galleryPhotos, photos } from "~/data/photos";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

/**
 * Mosaïque de l'accueil, composée à la main sur 12 colonnes × 2 rangées (aucun vide) :
 * rangée 1 → 5 + 4 + 3 ; rangée 2 → (5) + 3 + 4.
 */
const PREVIEW = [
  { photo: photos.palettes, cell: "col-span-2 aspect-[4/3.4] lg:col-span-5 lg:row-span-2 lg:aspect-auto" },
  { photo: photos.atelierRcp, cell: "aspect-square lg:col-span-4 lg:aspect-auto" },
  { photo: photos.desobstruction, cell: "aspect-square lg:col-span-3 lg:aspect-auto" },
  { photo: photos.claquesDorsales, cell: "aspect-square lg:col-span-3 lg:aspect-auto" },
  { photo: photos.participants, cell: "aspect-square lg:col-span-4 lg:aspect-auto" },
];

const previewPhotos = PREVIEW.map((item) => item.photo);

/** Aperçu de la galerie : des images réelles des séances, avec visionneuse. */
export function GalleryPreviewSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { locale, t } = useI18n();
  const { title } = t.galleryPreview;

  return (
    <section aria-labelledby="galerie-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="galerie-title"
            eyebrow={t.galleryPreview.eyebrow}
            title={
              <>
                {title.lead} <span className="text-editorial text-brand-600">{title.highlight}</span>
              </>
            }
            intro={t.galleryPreview.intro}
          />
          <Reveal>
            <Link to={pagePath("gallery", locale)} className={cn(buttonVariants({ variant: "outline" }))}>
              {t.galleryPreview.seeAll(galleryPhotos.length)}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal as="ul" className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:grid-rows-[17rem_17rem]">
          {PREVIEW.map((item, index) => (
            <li key={item.photo.id} className={item.cell}>
              <GalleryTile
                photo={item.photo}
                sizes={index === 0 ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 32vw, 46vw"}
                onOpen={() => setOpenIndex(index)}
                className="h-full"
              />
            </li>
          ))}
        </Reveal>
      </div>
      <Lightbox photos={previewPhotos} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </section>
  );
}
