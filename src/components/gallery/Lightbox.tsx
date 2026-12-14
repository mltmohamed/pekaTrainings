import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import type { Photo } from "~/data/photos";
import { useBodyScrollLock } from "~/hooks/useBodyScrollLock";
import { useI18n } from "~/i18n/useI18n";

interface LightboxProps {
  photos: Photo[];
  /** Index de la photo affichée, `null` si fermée. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;

/** Visionneuse plein écran : clavier (← → Échap), boutons et balayage tactile. */
export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const { locale, t } = useI18n();
  useBodyScrollLock(open);

  const go = (step: number) => {
    if (index === null) return;
    onNavigate((index + step + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (index === null) return null;
  const photo = photos[index];

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > SWIPE_THRESHOLD) go(delta < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  const navButton =
    "absolute top-1/2 z-10 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20";

  // Rendu dans <body> : la visionneuse échappe au confinement des sections (content-visibility).
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.viewerLabel}
      className="fixed inset-0 z-[60] flex flex-col bg-navy-950/95 backdrop-blur-sm"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <p className="font-display text-sm font-semibold tabular-nums" aria-live="polite">
          {index + 1} / {photos.length}
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex size-12 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X className="size-6" aria-hidden="true" />
          <span className="sr-only">{t.gallery.closeViewer}</span>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        <figure className="flex h-full max-h-full flex-col items-center justify-center" onClick={(event) => event.stopPropagation()}>
          <ResponsivePhoto
            key={photo.id}
            photo={photo}
            sizes="(min-width: 1024px) 70vw, 100vw"
            priority
            className="flex min-h-0 justify-center"
            imgClassName="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-xl object-contain shadow-lift"
          />
          <figcaption className="mt-4 max-w-2xl text-center text-sm text-brand-100/85">{photo.caption[locale]}</figcaption>
        </figure>

        <button type="button" onClick={(event) => { event.stopPropagation(); go(-1); }} className={`${navButton} left-2 sm:left-6`}>
          <ChevronLeft className="size-6" aria-hidden="true" />
          <span className="sr-only">{t.gallery.previous}</span>
        </button>
        <button type="button" onClick={(event) => { event.stopPropagation(); go(1); }} className={`${navButton} right-2 sm:right-6`}>
          <ChevronRight className="size-6" aria-hidden="true" />
          <span className="sr-only">{t.gallery.next}</span>
        </button>
      </div>
      <div className="h-6 shrink-0" />
    </div>,
    document.body,
  );
}
