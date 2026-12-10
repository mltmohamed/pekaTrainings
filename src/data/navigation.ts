/** Liens de navigation principaux (en-tête, menu mobile, pied de page). */
export interface NavigationLink {
  label: string;
  to: string;
}

export const mainNavigation: NavigationLink[] = [
  { label: "Accueil", to: "/" },
  { label: "Nos formations", to: "/formations" },
  { label: "À propos", to: "/a-propos" },
  { label: "Galerie", to: "/galerie" },
  { label: "Contact", to: "/contact" },
];
