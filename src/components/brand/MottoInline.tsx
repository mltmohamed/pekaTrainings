import { site } from "~/data/site";
import { cn } from "~/lib/cn";

/** Devise du centre en petites capitales espacées. */
export function MottoInline({ className }: { className?: string }) {
  return (
    <p className={cn("font-display text-[0.7rem] font-bold tracking-[0.22em] uppercase", className)}>{site.motto}</p>
  );
}
