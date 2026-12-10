"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import ProductList from "./ProductList";
import { type CategoryRecord, type ProductRecord } from "@/lib/pocketbase";
import { translations } from "@/app/data/translations";
import { useLanguage } from "@/app/context/LanguageContext";

export type ProductsError = "categoriesLoad" | "productsLoad";

interface ProductsViewProps {
  categories: CategoryRecord[];
  items: ProductRecord[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  selectedCategory: string;
  error: ProductsError | null;
}

// The products page in the browser. page.tsx loads the products on the server; this
// part handles the clicks. A click only changes the URL, and Next.js asks the server
// for the page at the new URL.
export default function ProductsView({
  categories,
  items,
  totalItems,
  totalPages,
  currentPage,
  selectedCategory,
  error,
}: ProductsViewProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const errorTexts = translations[language].errors;

  // isPending is true while the server sends the new page: the products show the
  // gray boxes meanwhile, so a click never looks like it did nothing
  const [isPending, startTransition] = useTransition();

  const updateUrl = (category: string, page: number) => {
    const params = new URLSearchParams();

    if (category) {
      params.set("category", category);
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    const query = params.toString();
    startTransition(() => {
      router.push(query ? `/${language}/products?${query}` : `/${language}/products`, {
        scroll: false,
      });
    });
  };

  const handlePageChange = (page: number) => {
    updateUrl(selectedCategory, page);
  };

  const handleCategoryChange = (category: string) => {
    updateUrl(category, 1);
  };

  return (
    <main className="bg-surface dark:bg-gray-900">
      {error && (
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorTexts[error]}
          </div>
        </div>
      )}
      <section>
        <ProductList
          onPageChange={handlePageChange}
          onCategoryChange={handleCategoryChange}
          loading={isPending}
          totalPages={totalPages}
          totalItems={totalItems}
          currentPage={currentPage}
          items={items}
          categories={categories}
          selectedCategory={selectedCategory}
        />
      </section>
    </main>
  );
}
