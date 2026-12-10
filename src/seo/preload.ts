/** Préchargement d'une photo affichée en haut de page (élément LCP), au format AVIF. */
import type { LinkDescriptor } from "react-router";
import { photoSrc, type Photo } from "~/data/photos";

export function preloadPhoto(photo: Photo, sizes: string): LinkDescriptor {
  // fetchPriority est valide en HTML mais absent du type LinkDescriptor de React Router.
  const link = {
    rel: "preload",
    as: "image",
    type: "image/avif",
    imageSrcSet: photo.widths.map((width) => `${photoSrc(photo, width, "avif")} ${width}w`).join(", "),
    imageSizes: sizes,
    fetchPriority: "high",
  };
  return link as LinkDescriptor;
}
