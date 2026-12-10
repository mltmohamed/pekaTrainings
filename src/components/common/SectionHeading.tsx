import type { ReactNode } from "react";
import { cn } from "~/lib/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "light";
  /** Niveau de titre : h2 par défaut, h1 pour les en-têtes de page. */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

/** Sur-titre + titre + introduction, cohérent sur tout le site. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "default",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", light && "text-care-500", align === "center" && "justify-center")}>
        <span className={cn("h-px w-6", light ? "bg-care-500" : "bg-brand-500")} aria-hidden="true" />
        {eyebrow}
      </p>
      <Heading
        id={id}
        className={cn(
          "mt-4 text-[2rem] leading-[1.08] font-extrabold sm:text-[2.6rem] lg:text-[3rem]",
          light && "text-white",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <p className={cn("mt-5 text-lg leading-relaxed", light ? "text-brand-100/85" : "text-muted")}>{intro}</p>
      )}
    </Reveal>
  );
}
