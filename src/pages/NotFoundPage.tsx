import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { EcgLine } from "~/components/brand/EcgLine";
import { buttonVariants } from "~/components/ui/button";
import { pageMeta } from "~/seo/meta";
import type { Route } from "./+types/NotFoundPage";

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: "Page introuvable",
    description: "La page demandée n'existe pas ou a été déplacée.",
    path: "/404",
    noIndex: true,
  });

/** Page 404 (pré-rendue en /404/index.html, servie par le serveur web). */
export default function NotFoundPage() {
  return (
    <section className="bg-brand-50">
      <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">
          Cette page est <span className="text-editorial text-brand-600">introuvable.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Le lien est peut-être incorrect ou la page a été déplacée. Retrouvez nos formations depuis l'accueil.
        </p>
        <EcgLine className="mt-8 h-8 w-64 text-brand-200" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className={buttonVariants()}>
            Retour à l'accueil
          </Link>
          <Link to="/formations" className={buttonVariants({ variant: "outline" })}>
            Nos formations
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
