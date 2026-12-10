import { Reveal } from "~/components/common/Reveal";
import { EcgLine } from "~/components/brand/EcgLine";
import { WhatsAppIcon } from "~/components/icons/WhatsAppIcon";
import { buttonVariants } from "~/components/ui/button";
import { site } from "~/data/site";
import { cn } from "~/lib/cn";

/** Appel à rejoindre le groupe WhatsApp officiel du centre. */
export function CommunitySection() {
  return (
    <section aria-labelledby="communaute-title" className="pb-20 sm:pb-28">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-care-700 via-care-600 to-[#1f7a4a] px-6 py-12 text-white shadow-lift sm:px-12 sm:py-16 lg:px-16">
          <EcgLine className="absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 text-white/10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.2em] text-white/80 uppercase">Communauté PEKA</p>
              <h2 id="communaute-title" className="mt-3 text-3xl leading-tight font-extrabold text-white sm:text-4xl">
                Rejoignez la communauté <span className="text-editorial">PEKA</span> sur WhatsApp.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
                Rejoignez le groupe officiel de PEKA TRAINING CENTER pour rester informé et échanger avec la
                communauté du centre.
              </p>
            </div>
            <a
              href={site.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "light", size: "lg" }), "text-care-700 [&_svg]:text-care-600")}
            >
              <WhatsAppIcon />
              Rejoindre le groupe
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
