import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { buttonVariants } from "~/components/ui/button";
import type { Training } from "~/data/trainings";
import { trainingPath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { accentStyles } from "~/lib/training-accent";
import { contactPathFor } from "./contact-path";

interface TrainingCardProps {
  training: Training;
  headingLevel?: "h2" | "h3";
  /** Carte visible dès l'ouverture : photo chargée en priorité. */
  priority?: boolean;
}

/** Carte de formation : photo, acronyme, description, demande d'informations. */
export function TrainingCard({ training, headingLevel: Heading = "h3", priority = false }: TrainingCardProps) {
  const accent = accentStyles[training.accent];
  const { locale, t } = useI18n();
  const path = trainingPath(training, locale);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0">
      <div className="relative overflow-hidden">
        <ResponsivePhoto
          photo={training.photo}
          priority={priority}
          sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
          className="aspect-[3/2]"
          imgClassName="object-left transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          decorative
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-xl leading-tight font-extrabold">
          <Link to={path} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {training.name[locale]}
          </Link>
        </Heading>
        <p className={cn("mt-1.5 text-sm font-semibold", accent.text)}>{training.subtitle[locale]}</p>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{training.summary[locale]}</p>

        <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-line pt-5">
          <Link to={contactPathFor(training, locale)} className={cn(buttonVariants({ size: "sm" }), "min-w-0 flex-1")}>
            {t.trainingCard.inquire}
          </Link>
          <Link
            to={path}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-navy-900 transition-colors hover:border-brand-500 hover:text-brand-600"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">{t.trainingCard.see(training.acronym[locale])}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
