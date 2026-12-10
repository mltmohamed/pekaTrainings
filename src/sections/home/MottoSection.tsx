import { EcgLine } from "~/components/brand/EcgLine";
import { Reveal } from "~/components/common/Reveal";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { photos } from "~/data/photos";

const MOTTO = [
  { word: "Se former.", line: "Acquérir les connaissances et la méthode." },
  { word: "Sauver.", line: "Transformer le savoir en gestes qui comptent." },
  { word: "Servir.", line: "Mettre ses compétences au service des autres." },
];

/** Section signature : la devise en grande typographie sur une photo de mise en situation. */
export function MottoSection() {
  return (
    <section aria-labelledby="devise-title" className="relative isolate overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
      <ResponsivePhoto
        photo={photos.miseEnSituation}
        sizes="100vw"
        decorative
        className="absolute inset-0 -z-20"
        imgClassName="object-[center_40%] grayscale-[35%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(6_23_51/0.96)_0%,rgb(11_37_82/0.9)_50%,rgb(11_37_82/0.72)_100%)]"
      />

      <div className="container-site">
        <h2 id="devise-title" className="eyebrow text-care-500">
          <span className="h-px w-6 bg-care-500" aria-hidden="true" />
          Notre devise
        </h2>

        <ul className="mt-10 space-y-6 sm:space-y-4">
          {MOTTO.map((item, index) => (
            <Reveal
              as="li"
              key={item.word}
              delay={index * 140}
              className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-8"
            >
              <span className="font-display text-[3.4rem] leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-[6rem] lg:text-[8.5rem]">
                {index === 1 ? <span className="text-editorial font-normal text-care-500">{item.word}</span> : item.word}
              </span>
              <span className="max-w-[15rem] pb-2 text-base leading-snug text-brand-100/80 sm:pb-4 lg:pb-6">{item.line}</span>
            </Reveal>
          ))}
        </ul>

        <EcgLine animated className="mt-14 h-10 text-care-500/70" />
      </div>
    </section>
  );
}
