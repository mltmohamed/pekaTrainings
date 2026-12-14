import { Check } from "lucide-react";
import { trainingIcons } from "~/components/icons/iconMaps";
import { trainingDisplayName, trainings } from "~/data/trainings";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";

interface TrainingChoiceProps {
  /** Identifiants des formations cochées. */
  selected: string[];
  onChange: (ids: string[]) => void;
  className?: string;
}

/** Choix d'une ou plusieurs formations (cases à cocher présentées en pastilles). */
export function TrainingChoice({ selected, onChange, className }: TrainingChoiceProps) {
  const { locale, t } = useI18n();
  const toggle = (id: string) =>
    onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);

  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-display text-sm font-semibold text-navy-900">
        <span>{t.contactForm.trainingsLegend}</span>
        <span className="text-xs font-normal whitespace-nowrap text-muted">{t.contactForm.multipleChoice}</span>
      </legend>
      <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
        {trainings.map((training) => {
          const Icon = trainingIcons[training.icon];
          const checked = selected.includes(training.id);
          return (
            <label
              key={training.id}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-100",
                checked ? "border-brand-500 bg-brand-50 text-navy-900" : "border-line bg-white text-ink hover:border-brand-200",
              )}
            >
              <input
                type="checkbox"
                name="trainings"
                value={training.id}
                checked={checked}
                onChange={() => toggle(training.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  checked ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-white",
                )}
              >
                {checked && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              <Icon className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span className="font-semibold leading-snug">{trainingDisplayName(training, locale)}</span>
            </label>
          );
        })}
      </div>
      <p className="text-xs text-muted">{t.contactForm.noTrainingHint}</p>
    </fieldset>
  );
}
