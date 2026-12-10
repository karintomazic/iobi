// Fake PocketBase data for Storybook and tests, and an MSW handler for the photos.
// Stories never call the real PocketBase: every request to /api/files/... is
// answered from here.
// Names, prices and sizes are made up and only used in Storybook.
import { http, HttpResponse } from "msw";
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

// `*` at the start matches any server address, so this works no matter
// what NEXT_PUBLIC_POCKETBASE_URL is set to.
const filesPath = "*/api/files/:collectionId/:recordId/:fileName";

/** The product photos. Pages load the products themselves on the server, so in
 * Storybook they're passed in as props; only the photos are fetched in the browser. */
export const pocketbaseHandlers = [
  http.get(filesPath, ({ params }) => photo(String(params.fileName))),
];
