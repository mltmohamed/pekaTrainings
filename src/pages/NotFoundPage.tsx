import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { EcgLine } from "~/components/brand/EcgLine";
import { buttonVariants } from "~/components/ui/button";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pagePath } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { pageMeta } from "~/seo/meta";
import type { Route } from "./+types/NotFoundPage";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.notFound;
  return pageMeta({
    locale,
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { fr: "/404", en: "/en/404" },
    noIndex: true,
  });
};

/** Page 404 (pré-rendue en /404/index.html et /en/404/index.html, servie par le serveur web). */
export default function NotFoundPage() {
  const { locale, t } = useI18n();
  const page = t.pages.notFound;

  return (
    <section className="bg-brand-50">
      <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">
          {page.title.lead} <span className="text-editorial text-brand-600">{page.title.highlight}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{page.text}</p>
        <EcgLine className="mt-8 h-8 w-64 text-brand-200" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to={pagePath("home", locale)} className={buttonVariants()}>
            {page.backHome}
          </Link>
          <Link to={pagePath("trainings", locale)} className={buttonVariants({ variant: "outline" })}>
            {t.nav.trainings}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
