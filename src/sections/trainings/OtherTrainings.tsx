import { SectionHeading } from "~/components/common/SectionHeading";
import { Reveal } from "~/components/common/Reveal";
import type { Training } from "~/data/trainings";
import { useI18n } from "~/i18n/useI18n";
import { TrainingCard } from "./TrainingCard";

/** Maillage interne : les autres formations du centre. */
export function OtherTrainings({ trainings }: { trainings: Training[] }) {
  const { t } = useI18n();
  const { othersEyebrow, othersTitle } = t.trainingPage;
  return (
    <section aria-labelledby="autres-formations-title" className="bg-brand-50 py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="autres-formations-title"
          eyebrow={othersEyebrow}
          title={
            <>
              {othersTitle.lead} <span className="text-editorial text-brand-600">{othersTitle.highlight}</span>
            </>
          }
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainings.map((training, index) => (
            <Reveal as="li" key={training.id} delay={index * 90}>
              <TrainingCard training={training} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
