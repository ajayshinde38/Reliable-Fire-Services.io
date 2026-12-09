import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-xs text-ink-muted">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex min-w-0 items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-hairline-strong" aria-hidden="true" />
              )}
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined} className="font-medium text-charcoal break-words">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="py-0.5 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

