import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  title: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (slug: string) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav className="flex items-center text-xs text-[#5F6368] py-3 px-1" aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap gap-1.5">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-1 hover:text-[#155E87] transition-colors"
            title="Startseite"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="sr-only">Startseite</span>
          </a>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.url} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-[#80868B]" />
              {isLast ? (
                <span className="font-semibold text-[#303030] truncate max-w-[200px] sm:max-w-none" aria-current="page">
                  {item.title}
                </span>
              ) : (
                <a
                  href={item.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.url);
                  }}
                  className="hover:text-[#155E87] transition-colors hover:underline"
                >
                  {item.title}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
