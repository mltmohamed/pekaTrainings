import type { ReactNode } from "react";
import { cn } from "~/lib/cn";

/** Style commun des champs (≥ 48 px de haut pour le tactile, 16 px pour éviter le zoom iOS). */
export const fieldClassName =
  "block min-h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink shadow-[inset_0_1px_2px_rgb(11_37_82/0.04)] transition-[border-color,box-shadow] placeholder:text-muted/60 hover:border-brand-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none user-invalid:border-accent-red";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}

/** Libellé + champ, avec mention obligatoire/facultatif. */
export function FormField({ label, htmlFor, required = false, hint, className, children }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className="flex items-baseline justify-between gap-3 font-display text-sm font-semibold text-navy-900">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-accent-red" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
    </div>
  );
}
