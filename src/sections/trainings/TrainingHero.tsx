import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Breadcrumbs, type BreadcrumbItem } from "~/components/common/Breadcrumbs";
import { trainingIcons } from "~/components/icons/iconMaps";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { buttonVariants } from "~/components/ui/button";
import { trainingDisplayName, type Training } from "~/data/trainings";
import { cn } from "~/lib/cn";
import { useI18n } from "~/i18n/useI18n";
import { whatsappLink } from "~/lib/contact-links";
import { accentStyles } from "~/lib/training-accent";
import { contactPathFor } from "./contact-path";

interface TrainingHeroProps {
  training: Training;
  breadcrumbs: BreadcrumbItem[];
}

/** En-tête d'une page formation : H1, présentation, actions et photo. */
export function TrainingHero({ training, breadcrumbs }: TrainingHeroProps) {
  const Icon = trainingIcons[training.icon];
  const accent = accentStyles[training.accent];
  const { locale, t } = useI18n();
  const labels = t.trainingPage;

  return (
    <section className="border-b border-line bg-brand-50">
      <div className="container-site grid items-center gap-12 pt-10 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-20">
        <div className="lg:col-span-7">
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 font-display text-sm font-extrabold text-navy-900 shadow-soft">
            <span className={cn("flex size-7 items-center justify-center rounded-full text-white", accent.bg)}>
              <Icon className="size-4" aria-hidden="true" />
            </span>
            {labels.badge(training.shortLabel[locale])}
          </p>
          <h1 className="mt-6 text-[2.4rem] leading-[1.04] font-extrabold sm:text-[3.4rem] lg:text-[3.9rem]">
            {trainingDisplayName(training, locale)}
          </h1>
          <p className={cn("mt-3 font-serif text-2xl italic sm:text-3xl", accent.text)}>{training.subtitle[locale]}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{training.intro[locale]}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={contactPathFor(training, locale)} className={buttonVariants({ size: "lg" })}>
              {labels.requestInfo}
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(t.whatsapp.trainingMessage(trainingDisplayName(training, locale)))}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "[&_svg]:text-care-600")}
            >
              <WhatsAppIcon />
              {labels.whatsapp}
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <ResponsivePhoto
              photo={training.photo}
              priority
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="aspect-[3/2]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
