/** Classes Tailwind associées à la couleur repère de chaque formation (pictogrammes du logo). */
import type { TrainingAccent } from "~/data/trainings";

export const accentStyles: Record<TrainingAccent, { text: string; bg: string; soft: string; dot: string }> = {
  red: { text: "text-accent-red", bg: "bg-accent-red", soft: "bg-red-50", dot: "bg-accent-red" },
  blue: { text: "text-accent-blue", bg: "bg-accent-blue", soft: "bg-brand-50", dot: "bg-accent-blue" },
  green: { text: "text-accent-green", bg: "bg-accent-green", soft: "bg-care-100", dot: "bg-accent-green" },
  orange: { text: "text-accent-orange", bg: "bg-accent-orange", soft: "bg-orange-50", dot: "bg-accent-orange" },
};
