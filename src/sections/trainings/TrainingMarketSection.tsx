import { TrendingUp } from "lucide-react";
import { Reveal } from "~/components/common/Reveal";
import type { Training } from "~/data/trainings";
import { trainingMarket } from "~/data/training-market";
import { useI18n } from "~/i18n/useI18n";
import { cn } from "~/lib/cn";
import { accentStyles } from "~/lib/training-accent";

/** Importance de la formation et débouchés sur le marché. */
export function TrainingMarketSection({ training }: { training: Training }) {
  const { locale, t } = useI18n();
  const labels = t.trainingPage;
  const market = trainingMarket[training.id];
  if (!market) return null;
  const accent = accentStyles[training.accent];

  return (
    <section aria-labelledby="debouches-title" className="border-t border-line py-16 sm:py-24">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">
            <span className="h-px w-6 bg-brand-500" aria-hidden="true" />
            {labels.marketEyebrow}
          </p>
          <h2 id="debouches-title" className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
            {labels.marketTitle.lead} <span className="text-editorial text-brand-600">{labels.marketTitle.highlight}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{market.importance[locale]}</p>
          {market.source && (
            <p className="mt-3 text-sm text-muted">
              {labels.sourceLabel(market.source.label)}{" "}
              <a href={market.source.url[locale]} target="_blank" rel="noopener noreferrer" className="underline">
                {labels.sourceLink}
              </a>
            </p>
          )}
        </Reveal>
        <ul className="grid content-start gap-4 lg:col-span-7">
          {market.demand[locale].map((item, index) => (
            <Reveal
              as="li"
              key={item}
              delay={index * 70}
              className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft"
            >
              <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-white", accent.bg)}>
                <TrendingUp className="size-4" aria-hidden="true" />
              </span>
              <span className="pt-1 font-semibold text-navy-900">{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
