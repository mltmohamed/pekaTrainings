import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Breadcrumbs, type BreadcrumbItem } from "~/components/common/Breadcrumbs";
import { trainingIcons } from "~/components/icons/iconMaps";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { ResponsivePhoto } from "~/components/media/ResponsivePhoto";
import { buttonVariants } from "~/components/ui/button";
import { trainingDisplayName, type Training } from "~/data/trainings";
import { cn } from "~/lib/cn";
import { trainingInquiryMessage, whatsappLink } from "~/lib/contact-links";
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

  return (
    <section className="border-b border-line bg-brand-50">
      <div className="container-site grid items-center gap-12 pt-10 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-20">
        <div className="lg:col-span-7">
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 font-display text-sm font-extrabold text-navy-900 shadow-soft">
            <span className={cn("flex size-7 items-center justify-center rounded-full text-white", accent.bg)}>
              <Icon className="size-4" aria-hidden="true" />
            </span>
            Formation {training.shortLabel}
          </p>
          <h1 className="mt-6 text-[2.4rem] leading-[1.04] font-extrabold sm:text-[3.4rem] lg:text-[3.9rem]">
            {trainingDisplayName(training)}
          </h1>
          <p className={cn("mt-3 font-serif text-2xl italic sm:text-3xl", accent.text)}>{training.frenchName}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{training.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={contactPathFor(training)} className={buttonVariants({ size: "lg" })}>
              Demander des informations
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(trainingInquiryMessage(trainingDisplayName(training)))}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "[&_svg]:text-care-600")}
            >
              <WhatsAppIcon />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <ResponsivePhoto
              photo={training.photo}
              priority
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="aspect-[4/3] lg:aspect-[4/4.6]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
