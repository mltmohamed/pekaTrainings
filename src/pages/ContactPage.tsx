import { PageIntro } from "~/components/common/PageIntro";
import { site } from "~/data/site";
import { localeFromPath } from "~/i18n/config";
import { getMessages } from "~/i18n/messages";
import { pageAlternates } from "~/i18n/paths";
import { useI18n } from "~/i18n/useI18n";
import { ContactSection } from "~/sections/contact/ContactSection";
import { CommunitySection } from "~/sections/home/CommunitySection";
import { pageBreadcrumbs } from "~/seo/breadcrumbs";
import { pageMeta } from "~/seo/meta";
import { breadcrumbSchema } from "~/seo/schemas";
import type { Route } from "./+types/ContactPage";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPath(location.pathname);
  const page = getMessages(locale).pages.contact;
  return pageMeta({
    locale,
    title: page.metaTitle,
    description: page.metaDescription(site.address.full),
    alternates: pageAlternates("contact"),
    schemas: [breadcrumbSchema(pageBreadcrumbs(locale, "contact"))],
  });
};

export default function ContactPage() {
  const { locale, t } = useI18n();
  const page = t.pages.contact;

  return (
    <>
      <PageIntro
        breadcrumbs={pageBreadcrumbs(locale, "contact")}
        eyebrow={t.nav.contact}
        title={
          <>
            {page.title.lead} <span className="text-editorial text-brand-600">{page.title.highlight}</span>
          </>
        }
        intro={page.intro}
      />
      <ContactSection showHeading={false} />
      <div className="bg-brand-50">
        <CommunitySection />
      </div>
    </>
  );
}
