import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { TrainingsGrid } from "~/sections/trainings/TrainingsGrid";

/** Aperçu des formations sur l'accueil. */
export function TrainingsSection() {
  const { locale, t } = useI18n();
  const section = t.trainingsSection;
  return (
    <section aria-labelledby="formations-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="formations-title"
            eyebrow={section.eyebrow}
            title={
              <>
                {section.title.lead} <span className="text-editorial text-brand-600">{section.title.highlight}</span>
              </>
            }
            intro={section.intro}
          />
          <Reveal>
            <Link
              to={pagePath("trainings", locale)}
              className="group inline-flex items-center gap-2 font-display font-bold whitespace-nowrap text-brand-600 hover:text-brand-700"
            >
              {section.all}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          <TrainingsGrid />
        </div>
      </div>
    </section>
  );
}
