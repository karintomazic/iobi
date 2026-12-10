// Fake PocketBase data and MSW handlers for Storybook and tests.
// Stories never call the real PocketBase: every request to
// /api/collections/... or /api/files/... is answered from here.
// Names, prices and sizes are made up and only used in Storybook.
import { delay, http, HttpResponse } from "msw";
import type { CategoryRecord, ProductRecord } from "@/lib/pocketbase";

export const mockCategories: CategoryRecord[] = [
  "fontane",
  "korita",
  "palcki",
  "zivali",
  "angelcki",
  "kipci",
  "stebri",
].map((key) => ({
  id: `cat_${key}`,
  collectionId: "category_col",
  collectionName: "category",
  category: key,
}));

// Photos from public/img. The fake products use them as their images.
const photos = [
  "hero_img1.jpg",
  "hero_img2.jpg",
  "hero_img3.jpg",
  "hero_img4.jpg",
  "hero_img5.jpg",
  "hero_img6.jpg",
  "category-1.jpg",
  "category-2.jpg",
  "category-3.jpg",
  "category-4.jpg",
];

// 25 products, so the products page has 2 pages (20 per page).
// Every 3rd product has a price, size and weight, like the real data
// where some are still missing. Every 5th product is featured.
export const mockProducts: ProductRecord[] = Array.from({ length: 25 }, (_, i) => {
  const number = i + 1;
  const category = mockCategories[i % mockCategories.length];

  return {
    id: `product${number}`,
    collectionId: "products_col",
    collectionName: "products",
    product_name: `Testni izdelek ${number}`,
    code: number,
    product_image: [photos[i % photos.length], photos[(i + 1) % photos.length]],
    price: number % 3 === 0 ? 45.5 : 0,
    size: number % 3 === 0 ? "40 x 30 cm" : "",
    weight: number % 3 === 0 ? "12 kg" : "",
    category: category.id,
    featured: number % 5 === 0,
  };
});

/** The shape PocketBase's getList() answers with. */
function listResponse<T>(items: T[], page: number, perPage: number) {
  const start = (page - 1) * perPage;

  return {
    page,
    perPage,
    totalItems: items.length,
    totalPages: Math.ceil(items.length / perPage),
    items: items.slice(start, start + perPage),
  };
}

/**
 * Answers an image request with the photo of the same name in public/img.
 * "missing.jpg" always fails, for stories that show a photo that can't load.
 */
async function photo(fileName: string) {
  if (fileName === "missing.jpg") {
    return new HttpResponse(null, { status: 404 });
  }
  const image = await fetch(`/img/${fileName}`);

  return new HttpResponse(await image.arrayBuffer(), {
    headers: { "Content-Type": "image/jpeg" },
  });
}

// `*` at the start matches any server address, so these work no matter
// what NEXT_PUBLIC_POCKETBASE_URL is set to.
const categoriesPath = "*/api/collections/category/records";
const productsPath = "*/api/collections/products/records";
const filesPath = "*/api/files/:collectionId/:recordId/:fileName";

/** Default handlers: the fake categories and products. */
export const pocketbaseHandlers = [
  http.get(categoriesPath, () => {
    return HttpResponse.json(listResponse(mockCategories, 1, 50));
  }),

  http.get(productsPath, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const perPage = Number(url.searchParams.get("perPage")) || 30;
    const filter = url.searchParams.get("filter") ?? "";

    let products = mockProducts;

    if (filter.includes("featured = true")) {
      products = products.filter((product) => product.featured);
    }

    // pb.filter() turns the category filter into: category.category = "zivali"
    const categoryMatch = filter.match(/category\.category = "(\w+)"/);
    if (categoryMatch) {
      const categoryKey = categoryMatch[1];
      products = products.filter((product) => product.category === `cat_${categoryKey}`);
    }

    return HttpResponse.json(listResponse(products, page, perPage));
  }),

  http.get(filesPath, ({ params }) => photo(String(params.fileName))),
];

/** No products yet: PocketBase answers, but with empty lists. */
export const emptyHandlers = [
  http.get(categoriesPath, () => HttpResponse.json(listResponse(mockCategories, 1, 50))),
  http.get(productsPath, () => HttpResponse.json(listResponse([], 1, 20))),
];

/** PocketBase is down: every request fails with a 500 error. */
export const errorHandlers = [
  http.get(categoriesPath, () => HttpResponse.json({ message: "Server error" }, { status: 500 })),
  http.get(productsPath, () => HttpResponse.json({ message: "Server error" }, { status: 500 })),
];

/** PocketBase never answers, so the loading state stays on screen. */
export const loadingHandlers = [
  http.get(categoriesPath, async () => {
    await delay("infinite");
  }),
  http.get(productsPath, async () => {
    await delay("infinite");
  }),
];
