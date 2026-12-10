import { cn } from "~/lib/cn";

interface EcgLineProps {
  className?: string;
  /** Anime le tracé une fois (désactivé si l'utilisateur réduit les animations). */
  animated?: boolean;
}

/** Tracé ECG repris du logo : signature graphique du site. */
export function EcgLine({ className, animated = false }: EcgLineProps) {
  return (
    <svg
      viewBox="0 0 240 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-6 w-full", animated && "ecg-animate", className)}
    >
      <path
        d="M0 12h92l6-8 7 16 6-20 6 20 5-8h118"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
