"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Footer from "@/app/components/Footer";
import ProductList from "./ProductList";
import { pb, type CategoryRecord, type ProductRecord } from "@/lib/pocketbase";
import { translations } from "@/app/data/translations";
import { useLanguage } from "@/app/context/LanguageContext";

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category") ?? "";
  const currentPage = Number(searchParams.get("page")) || 1;

  const [items, setItems] = useState<ProductRecord[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  // true until the first products arrive, so the page never shows "no products" too early
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<"categoriesLoad" | "productsLoad" | null>(null);

  const { language } = useLanguage();
  const errorTexts = translations[language].errors;

  const PAGE_SIZE = 20;

  const updateUrl = (category: string, page: number) => {
    const params = new URLSearchParams();

    if (category) {
      params.set("category", category);
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    const query = params.toString();
    router.push(query ? `/${language}/products?${query}` : `/${language}/products`, {
      scroll: false,
    });
  };

  // Fetch categories on component mount. They don't touch `loading`: only the products
  // decide when the skeleton goes away.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoryRecords = await pb.collection("category").getList(1, 50, {
          requestKey: null,
        });
        setCategories(categoryRecords.items);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError("categoriesLoad");
      }
    };
    fetchCategories();
  }, []);

  // Fetch products whenever selectedCategory or currentPage changes
  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const filter = selectedCategory
          ? pb.filter("category.category = {:category}", { category: selectedCategory })
          : "";

        const records = await pb.collection("products").getList(currentPage, PAGE_SIZE, {
          requestKey: null,
          filter: filter,
          // by product number (Šifra), like the catalogue, so the order never jumps around.
          // Products with the same number (or none) are sorted by name.
          sort: "code,product_name",
        });

        if (ignore) return;
        setItems(records.items);
        setTotalItems(records.totalItems);
        setTotalPages(records.totalPages || Math.ceil(records.totalItems / PAGE_SIZE));
        // loaded fine, so an old "couldn't load the products" message goes away
        // (a categories message stays)
        setError((prev) => (prev === "productsLoad" ? null : prev));
      } catch (err) {
        if (ignore) return;
        console.error("Error fetching products:", err);
        setError("productsLoad");
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [selectedCategory, currentPage]);

  const handlePageChange = (page: number) => {
    updateUrl(selectedCategory, page);
  };

  const handleCategoryChange = (category: string) => {
    updateUrl(category, 1);
  };

  return (
    <div>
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
            loading={loading}
            totalPages={totalPages}
            totalItems={totalItems}
            currentPage={currentPage}
            items={items}
            categories={categories}
            selectedCategory={selectedCategory}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}

// useSearchParams() only works in the browser. Suspense tells Next.js to
// build the rest of the page ahead of time and fill this part in there.
export default function Products() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
