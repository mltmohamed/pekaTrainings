import { photos } from "~/data/photos";
import { site } from "~/data/site";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pageAlternates } from "~/i18n/paths";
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

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.home;
  return pageMeta({
    locale,
    title: page.metaTitle(site.name),
    description: page.metaDescription,
    alternates: pageAlternates("home"),
    schemas: [websiteSchema(locale)],
  });
};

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
