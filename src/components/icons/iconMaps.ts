/** Associe les identifiants d'icônes des données aux composants Lucide. */
import {
  Activity,
  Ambulance,
  BookOpen,
  BriefcaseMedical,
  GraduationCap,
  Hand,
  HandHelping,
  HeartPulse,
  Pill,
  ShieldCheck,
  Siren,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { CommitmentIcon } from "~/data/commitments";
import type { TrainingIcon } from "~/data/trainings";

export const trainingIcons: Record<TrainingIcon, LucideIcon> = {
  "heart-pulse": HeartPulse,
  activity: Activity,
  ambulance: Ambulance,
  "briefcase-medical": BriefcaseMedical,
  "hand-helping": HandHelping,
  pill: Pill,
};

export const commitmentIcons: Record<CommitmentIcon, LucideIcon> = {
  hand: Hand,
  siren: Siren,
  "graduation-cap": GraduationCap,
  "shield-check": ShieldCheck,
  "book-open": BookOpen,
  users: Users,
};
