"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { translations } from "@/app/data/translations";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ProductPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ProductPaginationProps) {
  const { language } = useLanguage();
  const t = translations[language].pagination;

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  type PageItem = number | "...";

  const getVisiblePages = (): PageItem[] => {
    if (totalPages <= 7) return pages;
    if (currentPage <= 4) return [...pages.slice(0, 5), "...", totalPages];
    if (currentPage >= totalPages - 3) return [1, "...", ...pages.slice(totalPages - 5)];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  const visiblePages = getVisiblePages();

  return (
    <nav aria-label={t.label} className="mt-12 flex items-center justify-center gap-1.5">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        aria-label={t.previous}
        disabled={currentPage === 1}
        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-stone-300 bg-white text-stone-500 transition-colors duration-200 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-stone-300 disabled:hover:text-stone-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-primary-light dark:hover:text-primary-light dark:disabled:hover:border-gray-600 dark:disabled:hover:text-gray-300"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {visiblePages.map((p, i) =>
        p === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="flex h-9 w-9 items-center justify-center text-sm text-stone-500 dark:text-gray-400"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            // screen readers hear "Page 2", and "current page" on the one that's open
            aria-label={`${t.page} ${p}`}
            aria-current={p === currentPage ? "page" : undefined}
            className={`h-9 w-9 rounded-full text-sm font-semibold transition-colors duration-200 ${
              p === currentPage
                ? "bg-primary text-white"
                : "border-2 border-stone-300 bg-white text-stone-600 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-primary-light dark:hover:text-primary-light"
            }`}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        aria-label={t.next}
        disabled={currentPage === totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-stone-300 bg-white text-stone-500 transition-colors duration-200 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-stone-300 disabled:hover:text-stone-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-primary-light dark:hover:text-primary-light dark:disabled:hover:border-gray-600 dark:disabled:hover:text-gray-300"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </nav>
  );
}
