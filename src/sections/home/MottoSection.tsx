import { MapPin } from "lucide-react";
import { EcgLine } from "~/components/brand/EcgLine";
import { Reveal } from "~/components/common/Reveal";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { photos } from "~/data/photos";
import { site } from "~/data/site";
import { useI18n } from "~/i18n/useI18n";

/** Section signature : la devise en grande typographie sur une photo de mise en situation. */
export function MottoSection() {
  const { t } = useI18n();
  const { title } = t.motto;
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
        <p className="eyebrow text-care-500">
          <span className="h-px w-6 bg-care-500" aria-hidden="true" />
          {t.motto.eyebrow}
        </p>

        <Reveal>
          <h2
            id="devise-title"
            className="mt-10 font-display text-white text-[3rem] leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-[5.5rem] lg:text-[7.5rem]"
          >
            {title.lead}{" "}
            <span className="text-editorial block font-normal text-care-500">{title.highlight}</span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-10 flex max-w-xl items-start gap-3 text-lg leading-relaxed text-brand-100/85">
            <MapPin className="mt-1 size-5 shrink-0 text-care-500" aria-hidden="true" />
            {t.motto.location(site.address.street)}
          </p>
        </Reveal>

        <EcgLine animated className="mt-14 h-10 text-care-500/70" />
      </div>
    </section>
  );
}
