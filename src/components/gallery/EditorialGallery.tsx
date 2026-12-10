import { useState } from "react";
import type { Photo } from "~/data/photos";
import { cn } from "~/lib/cn";
import { GalleryTile } from "./GalleryTile";
import { Lightbox } from "./Lightbox";

/**
 * Motif de la grille éditoriale : 2 = case haute (2 rangées), 1 = case normale.
 * Vérifié sans aucun vide en 2 et en 3 colonnes (remplissage dense) pour 16 photos ;
 * au-delà, le motif se répète.
 */
const ROW_SPANS = [2, 1, 1, 2, 1, 2, 2, 1, 1, 2, 1, 2, 1, 2, 2, 1];

/** Galerie complète en grille asymétrique, avec visionneuse. */
export function EditorialGallery({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-flow-row-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-5 lg:auto-rows-[17.5rem] lg:grid-cols-3">
        {photos.map((photo, index) => (
          <li key={photo.id} className={cn(ROW_SPANS[index % ROW_SPANS.length] === 2 && "row-span-2")}>
            <GalleryTile
              photo={photo}
              sizes="(min-width: 1024px) 31vw, 46vw"
              className="h-full"
              onOpen={() => setOpenIndex(index)}
            />
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  );
}
