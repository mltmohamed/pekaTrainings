/** Titre de colonne du pied de page. */
export function FooterTitle({ children }: { children: string }) {
  return <h2 className="font-display text-xs font-bold tracking-[0.2em] text-care-500 uppercase">{children}</h2>;
}

export const footerLinkClass =
  "inline-flex text-brand-100/80 underline-offset-4 transition-colors hover:text-white hover:underline";

/** Pastille ronde qui porte l'icône d'une ligne de coordonnées. */
export const footerIconClass =
  "flex size-9 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-care-500";
