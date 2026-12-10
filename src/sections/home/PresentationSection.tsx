import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { commitmentIcons } from "~/components/icons/iconMaps";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { pillars } from "~/data/commitments";
import { photos } from "~/data/photos";

interface PresentationSectionProps {
  /** Affiche le lien vers la page « À propos » (accueil uniquement). */
  showAboutLink?: boolean;
}

/** « Former aujourd'hui les acteurs des urgences de demain. » */
export function PresentationSection({ showAboutLink = true }: PresentationSectionProps) {
  return (
    <section aria-labelledby="presentation-title" className="bg-brand-50 py-20 sm:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="overflow-hidden rounded-[1.75rem] shadow-soft">
            <ResponsivePhoto
              photo={photos.coursTheorique}
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="aspect-[4/5]"
            />
          </div>
          <div className="absolute -right-3 -bottom-8 w-[42%] overflow-hidden rounded-2xl border-[6px] border-brand-50 shadow-lift sm:-right-8">
            <ResponsivePhoto photo={photos.echanges} sizes="(min-width: 1024px) 16vw, 40vw" className="aspect-square" />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <SectionHeading
            id="presentation-title"
            eyebrow="Le centre"
            title={
              <>
                Former aujourd'hui les acteurs des urgences <span className="text-editorial text-brand-600">de demain.</span>
              </>
            }
            intro="PEKA TRAINING CENTER accompagne les apprenants et les professionnels de santé qui souhaitent développer leurs compétences en secourisme, réanimation et prise en charge préhospitalière. Le centre propose des formations théoriques et pratiques pour renforcer les capacités de chacun face aux situations d'urgence."
          />

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {pillars.map((pillar, index) => {
              const Icon = commitmentIcons[pillar.icon];
              return (
                <Reveal as="li" key={pillar.title} delay={index * 80} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-soft">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{pillar.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{pillar.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>

          {showAboutLink && (
            <Reveal className="mt-10">
              <Link
                to="/a-propos"
                className="group inline-flex items-center gap-2 font-display font-bold text-brand-600 hover:text-brand-700"
              >
                Découvrir notre engagement
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
