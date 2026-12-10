import { site } from "~/data/site";
import { cn } from "~/lib/cn";

/** « SE FORMER • SAUVER • SERVIR » sur une ligne. */
export function MottoInline({ className }: { className?: string }) {
  return (
    <p className={cn("font-display text-[0.7rem] font-bold tracking-[0.22em] uppercase", className)}>
      {site.motto.map((word, index) => (
        <span key={word}>
          {index > 0 && <span className="mx-2 text-care-500" aria-hidden="true">•</span>}
          {word}
        </span>
      ))}
    </p>
  );
}
