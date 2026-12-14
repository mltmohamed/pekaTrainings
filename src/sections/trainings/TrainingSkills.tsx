import { Check } from "lucide-react";
import { Reveal } from "~/components/common/Reveal";
import type { Training } from "~/data/trainings";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { accentStyles } from "~/lib/training-accent";

/** Compétences travaillées pendant la formation. */
export function TrainingSkills({ training }: { training: Training }) {
  const accent = accentStyles[training.accent];
  const { locale, t } = useI18n();
  const labels = t.trainingPage;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-4">
        <p className="eyebrow">
          <span className="h-px w-6 bg-brand-500" aria-hidden="true" />
          {labels.skillsEyebrow}
        </p>
        <h2 id="competences-title" className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
          {labels.skillsTitle.lead} <span className="text-editorial text-brand-600">{labels.skillsTitle.highlight}</span>
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          {labels.skillsIntro}
        </p>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {training.skills[locale].map((skill, index) => (
          <Reveal
            as="li"
            key={skill}
            delay={index * 70}
            className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft"
          >
            <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-white", accent.bg)}>
              <Check className="size-4" aria-hidden="true" />
            </span>
            <span className="pt-1 font-semibold text-navy-900">{skill}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
