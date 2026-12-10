import { Reveal } from "~/components/common/Reveal";
import { SectionHeading } from "~/components/common/SectionHeading";
import { commitmentIcons } from "~/components/icons/iconMaps";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { reasons } from "~/data/commitments";
import { photos } from "~/data/photos";

/** « Pourquoi choisir PEKA TRAINING CENTER » — fond bleu nuit, liste numérotée. */
export function WhyChooseSection() {
  return (
    <section aria-labelledby="pourquoi-title" className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand-600/20 blur-3xl"
      />
      <div className="container-site relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="pourquoi-title"
            tone="light"
            eyebrow="Pourquoi PEKA"
            title={
              <>
                Une formation qui prépare <span className="text-editorial text-care-500">au terrain.</span>
              </>
            }
            intro="Transmettre des connaissances utiles, renforcer la pratique et contribuer à une meilleure réponse face aux urgences : c'est l'engagement du centre."
          />
          <Reveal className="mt-10 overflow-hidden rounded-[1.75rem] ring-1 ring-white/10 max-lg:hidden">
            <ResponsivePhoto photo={photos.moniteur} sizes="34vw" className="aspect-[4/3.4]" />
          </Reveal>
        </div>

        <ol className="lg:col-span-7 lg:pt-4">
          {reasons.map((reason, index) => {
            const Icon = commitmentIcons[reason.icon];
            return (
              <Reveal
                as="li"
                key={reason.title}
                delay={index * 90}
                className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-white/10 py-8 last:border-b sm:grid-cols-[4.5rem_auto_1fr] sm:gap-x-6"
              >
                <span className="font-serif text-4xl text-white/30 italic max-sm:hidden" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/5 text-care-500 ring-1 ring-white/10 transition-colors group-hover:bg-care-600 group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{reason.title}</h3>
                  <p className="mt-2 leading-relaxed text-brand-100/75">{reason.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
