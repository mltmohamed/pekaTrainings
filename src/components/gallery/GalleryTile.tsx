import { Expand } from "lucide-react";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import type { Photo } from "~/data/photos";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface GalleryTileProps {
  photo: Photo;
  sizes: string;
  onOpen: () => void;
  className?: string;
  /** Classe de ratio (ex. aspect-[3/4]) ; absente = remplit la cellule. */
  aspectClassName?: string;
}

/** Vignette cliquable : léger zoom et légende au survol, ouvre la visionneuse. */
export function GalleryTile({ photo, sizes, onOpen, className, aspectClassName }: GalleryTileProps) {
  const { locale, t } = useI18n();
  const caption = photo.caption[locale];
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl bg-brand-100 text-left shadow-soft focus-visible:outline-offset-4",
        className,
      )}
    >
      <ResponsivePhoto
        photo={photo}
        sizes={sizes}
        className={cn("h-full", aspectClassName)}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <span className="absolute inset-x-4 bottom-4 flex translate-y-2 items-end justify-between gap-3 text-white opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="text-sm leading-snug font-semibold">{caption}</span>
        <Expand className="size-4 shrink-0" aria-hidden="true" />
      </span>
      <span className="sr-only">{t.gallery.enlarge(caption)}</span>
    </button>
  );
}
