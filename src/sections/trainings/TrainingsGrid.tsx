import { Reveal } from "~/components/common/Reveal";
import { trainings } from "~/data/trainings";
import { TrainingCard } from "./TrainingCard";

interface TrainingsGridProps {
  headingLevel?: "h2" | "h3";
  /** Grille en haut de page : affichée immédiatement, première photo prioritaire (LCP). */
  aboveTheFold?: boolean;
}

/** Grille des formations : 1 colonne mobile, 2 tablette, 4 grand écran. */
export function TrainingsGrid({ headingLevel = "h3", aboveTheFold = false }: TrainingsGridProps) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {trainings.map((training, index) => {
        const card = <TrainingCard training={training} headingLevel={headingLevel} priority={aboveTheFold && index === 0} />;
        return aboveTheFold ? (
          <li key={training.slug}>{card}</li>
        ) : (
          <Reveal as="li" key={training.slug} delay={index * 90}>
            {card}
          </Reveal>
        );
      })}
    </ul>
  );
}
