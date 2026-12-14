import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

/** Devise du centre en petites capitales espacées. */
export function MottoInline({ className }: { className?: string }) {
  const { locale } = useI18n();
  return (
    <p className={cn("font-display text-[0.7rem] font-bold tracking-[0.22em] uppercase", className)}>{site.motto[locale]}</p>
  );
}
