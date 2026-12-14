import { photoFallback, photoSrc, type Photo } from "~/data/photos";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface ResponsivePhotoProps {
  photo: Photo;
  /** Attribut `sizes` : largeur affichée selon l'écran. */
  sizes: string;
  /** Image principale de la page (LCP) : chargée en priorité. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Texte alternatif vide si l'image est purement décorative. */
  decorative?: boolean;
}

/** Photo en AVIF/WebP multi-résolutions, avec JPEG de repli et dimensions fixées (pas de CLS). */
export function ResponsivePhoto({
  photo,
  sizes,
  priority = false,
  className,
  imgClassName,
  decorative = false,
}: ResponsivePhotoProps) {
  const { locale } = useI18n();
  const srcSet = (format: "avif" | "webp") =>
    photo.widths.map((width) => `${photoSrc(photo, width, format)} ${width}w`).join(", ");

  return (
    <picture className={cn("block", className)}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={photoFallback(photo)}
        alt={decorative ? "" : photo.alt[locale]}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </picture>
  );
}
