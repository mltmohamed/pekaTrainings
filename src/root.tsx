import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { localeFromPath, localeInfo } from "~/i18n/config";
import { env } from "~/lib/env";
import { organizationSchema } from "~/seo/schemas";
import type { Route } from "./+types/root";
import "./styles/global.css";
import displayFont from "@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url";
import editorialFont from "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2?url";

export const links: Route.LinksFunction = () => [
  // Polices du titre principal, préchargées pour un affichage immédiat.
  { rel: "preload", href: displayFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: editorialFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

/** Active les animations d'apparition seulement si JavaScript est disponible. */
const enableJsClass = "document.documentElement.classList.add('js')";

export function Layout({ children }: { children: ReactNode }) {
  const locale = localeFromPath(useLocation().pathname);
  return (
    <html lang={localeInfo[locale].htmlLang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0b2552" />
        <meta name="format-detection" content="telephone=no" />
        {env.googleSiteVerification && <meta name="google-site-verification" content={env.googleSiteVerification} />}
        <script dangerouslySetInnerHTML={{ __html: enableJsClass }} />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(locale)) }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
