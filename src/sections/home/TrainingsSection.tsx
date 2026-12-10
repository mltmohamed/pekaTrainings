import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { TrainingsGrid } from "~/sections/trainings/TrainingsGrid";

/** Aperçu des quatre formations sur l'accueil. */
export function TrainingsSection() {
  return (
    <section aria-labelledby="formations-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="formations-title"
            eyebrow="Nos formations"
            title={
              <>
                Quatre programmes pour agir <span className="text-editorial text-brand-600">face à l'urgence.</span>
              </>
            }
            intro="Du geste qui sauve aux prises en charge avancées : des formations en premiers secours, réanimation cardio-pulmonaire et soins préhospitaliers à Bamako."
          />
          <Reveal>
            <Link
              to="/formations"
              className="group inline-flex items-center gap-2 font-display font-bold whitespace-nowrap text-brand-600 hover:text-brand-700"
            >
              Toutes les formations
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
