import type { ReactNode } from "react";
import { EcgLine } from "~/components/brand/EcgLine";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageIntroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
}

/** En-tête des pages intérieures (contient le H1 de la page). */
export function PageIntro({ breadcrumbs, eyebrow, title, intro, children }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-brand-50">
      <div className="container-site relative pt-10 pb-14 sm:pt-14 sm:pb-20">
        <Breadcrumbs items={breadcrumbs} />
        <p className="eyebrow mt-10">
          <span className="h-px w-6 bg-brand-500" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-[2.4rem] leading-[1.04] font-extrabold sm:text-[3.4rem] lg:text-[4rem]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        {children}
      </div>
      <EcgLine className="absolute right-0 bottom-6 h-10 w-[46%] text-brand-200 max-sm:hidden" />
    </section>
  );
}
