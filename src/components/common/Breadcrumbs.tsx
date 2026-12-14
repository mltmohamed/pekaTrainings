import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useI18n } from "~/i18n/useI18n";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** Fil d'Ariane (le dernier élément correspond à la page courante). */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { t } = useI18n();
  return (
    <nav aria-label={t.common.breadcrumbLabel}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="font-medium text-navy-900">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link to={item.path} className="transition-colors hover:text-brand-600">
                    {item.name}
                  </Link>
                  <ChevronRight className="size-3.5 text-brand-200" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
