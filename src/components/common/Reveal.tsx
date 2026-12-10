import type { CSSProperties, ElementType, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  /** Décalage en millisecondes, pour enchaîner plusieurs éléments. */
  delay?: number;
  className?: string;
}

/** Apparition progressive au défilement (voir useRevealOnScroll et global.css). */
export function Reveal({ children, as: Tag = "div", delay = 0, className }: RevealProps) {
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;
  return (
    <Tag data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
