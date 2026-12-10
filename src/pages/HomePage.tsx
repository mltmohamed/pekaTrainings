import { photos } from "~/data/photos";
import { site } from "~/data/site";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { GalleryPreviewSection } from "~/sections/home/GalleryPreviewSection";
import { HeroSection } from "~/sections/home/HeroSection";
import { MottoSection } from "~/sections/home/MottoSection";
import { PresentationSection } from "~/sections/home/PresentationSection";
import { TrainingsSection } from "~/sections/home/TrainingsSection";
import { WhyChooseSection } from "~/sections/home/WhyChooseSection";
import { ContactSection } from "~/sections/contact/ContactSection";
import { pageMeta } from "~/seo/meta";
import { preloadPhoto } from "~/seo/preload";
import { websiteSchema } from "~/seo/schemas";
import type { Route } from "./+types/HomePage";

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: `${site.name} — Centre de formation en santé à Bamako`,
    description:
      "Formations en premiers secours, réanimation cardio-pulmonaire et prise en charge préhospitalière à Bamako : BLS, ACLS, PHTLS et First Aid Level 1 avec PEKA TRAINING CENTER.",
    path: "/",
    schemas: [websiteSchema()],
  });

/** Précharge la photo du hero (élément LCP) au format le plus léger. */
export const links: Route.LinksFunction = () => [
  preloadPhoto(photos.immobilisation, "(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 92vw"),
];

/** Sections sous la ligne de flottaison : rendu différé (voir .defer-render). */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="defer-render">
        <PresentationSection />
      </div>
      <div className="defer-render">
        <TrainingsSection />
      </div>
      <div className="defer-render">
        <WhyChooseSection />
      </div>
      <div className="defer-render">
        <MottoSection />
      </div>
      <div className="defer-render">
        <GalleryPreviewSection />
      </div>
      <div className="defer-render">
        <CommunitySection />
      </div>
      <div className="defer-render">
        <ContactSection />
      </div>
    </>
  );
}
