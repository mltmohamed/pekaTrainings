import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { EcgLine } from "~/components/brand/EcgLine";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { buttonVariants } from "~/components/ui/button";
import { photos } from "~/data/photos";
import { site } from "~/data/site";
import { trainingPath, trainings } from "~/data/trainings";
import { cn } from "~/lib/cn";
import { whatsappLink } from "~/lib/contact-links";
import { accentStyles } from "~/lib/training-accent";

const HERO_PHOTO = photos.immobilisation;

/** Accueil : promesse, actions principales et photo d'une vraie séance pratique. */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-full w-full bg-[radial-gradient(60%_70%_at_85%_30%,var(--color-brand-50)_0%,transparent_70%)] lg:w-[60%]"
      />

      <div className="container-site relative grid items-center gap-12 pt-8 pb-16 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-24">
        <div className="lg:col-span-7 lg:pr-6">
          <p className="eyebrow">
            <span className="size-2 rounded-full bg-care-500 ring-4 ring-care-100" aria-hidden="true" />
            Centre de formation en santé · Bamako, Mali
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.85rem] leading-[0.98] font-extrabold sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.1rem]"
          >
            Se former pour mieux <span className="text-editorial text-brand-600">sauver des vies.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Développez vos compétences en premiers secours, réanimation et prise en charge préhospitalière avec{" "}
            <strong className="font-semibold text-navy-900">{site.name}</strong>.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/formations" className={buttonVariants({ size: "lg" })}>
              Découvrir nos formations
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Bonjour PEKA TRAINING CENTER, je souhaite avoir des informations sur vos formations.")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "[&_svg]:text-care-600")}
            >
              <WhatsAppIcon />
              Nous contacter sur WhatsApp
            </a>
          </div>

          <div className="mt-12 border-t border-line pt-6">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-muted uppercase">Nos formations</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {trainings.map((training) => (
                <li key={training.slug}>
                  <Link
                    to={trainingPath(training)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white px-4 font-display text-sm font-bold text-navy-900 transition-colors hover:border-brand-200 hover:bg-brand-50"
                  >
                    <span className={cn("size-2 rounded-full", accentStyles[training.accent].dot)} aria-hidden="true" />
                    {training.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2.25rem] border border-brand-200 max-lg:hidden"
          />
          <figure className="relative overflow-hidden rounded-[2rem] bg-brand-100 shadow-lift">
            <ResponsivePhoto
              photo={HERO_PHOTO}
              priority
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 92vw"
              className="aspect-[4/4.2] sm:aspect-[5/4] lg:aspect-[4/5]"
              imgClassName="object-[center_45%]"
            />
            <figcaption className="absolute top-4 right-4 left-4 flex sm:left-auto">
              <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-navy-900 shadow-soft backdrop-blur">
                Séance pratique · {HERO_PHOTO.caption.toLowerCase()}
              </span>
            </figcaption>
          </figure>

          <div className="relative mx-4 -mt-12 rounded-2xl bg-navy-950 p-5 text-white shadow-lift sm:mx-auto sm:max-w-sm lg:absolute lg:bottom-10 lg:-left-14 lg:mx-0 lg:mt-0 lg:w-72">
            <p className="font-display text-[0.68rem] font-bold tracking-[0.24em] text-care-500 uppercase">Notre devise</p>
            <p className="mt-2 font-display text-lg leading-snug font-extrabold">
              Se former <span className="text-care-500">•</span> Sauver <span className="text-care-500">•</span> Servir
            </p>
            <EcgLine className="mt-3 h-5 text-care-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
