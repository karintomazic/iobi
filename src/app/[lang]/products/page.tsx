import Footer from "@/app/components/Footer";
import { getCategories, getProductsPage } from "@/lib/products";
import type { CategoryRecord, ProductRecord } from "@/lib/pocketbase";
import ProductsView, { type ProductsError } from "./ProductsView";

/** "2" → 2. Anything else (missing, 0, -1, 1.5, "abc") → page 1. */
function readPage(value: string | string[] | undefined): number {
  const page = Number(value);
  if (Number.isInteger(page) && page >= 1) {
    return page;
  }
  return 1;
}

// Runs on the server for every visit: the products are already in the HTML, so
// visitors see them right away and search engines can read them.
// The category and page come from the URL: /sl/products?category=zivali&page=2
export default async function ProductsPage({ searchParams }: PageProps<"/[lang]/products">) {
  const query = await searchParams;
  const selectedCategory = typeof query.category === "string" ? query.category : "";
  const currentPage = readPage(query.page);

  let error: ProductsError | null = null;

  let categories: CategoryRecord[] = [];
  try {
    categories = await getCategories();
  } catch (err) {
    console.error("Error fetching categories:", err);
    error = "categoriesLoad";
  }

  let items: ProductRecord[] = [];
  let totalItems = 0;
  let totalPages = 1;
  try {
    const result = await getProductsPage(selectedCategory, currentPage);
    items = result.items;
    totalItems = result.totalItems;
    totalPages = result.totalPages;
  } catch (err) {
    console.error("Error fetching products:", err);
    error = "productsLoad";
  }

  return (
    <>
      <ProductsView
        categories={categories}
        items={items}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={currentPage}
        selectedCategory={selectedCategory}
        error={error}
      />
      <Footer />
    </>
  );
}
