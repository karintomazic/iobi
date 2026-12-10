import { pb } from "@/lib/pocketbase";

// The PocketBase requests the pages make on the server. `requestKey: null` because the
// client is shared: by default PocketBase cancels a request when the same one starts
// again, and on the server many visitors can ask at once.

export const PAGE_SIZE = 20;

export async function getCategories() {
  const result = await pb.collection("category").getList(1, 50, { requestKey: null });
  return result.items;
}

/** One page of products, optionally only one category. */
export async function getProductsPage(category: string, page: number) {
  return pb.collection("products").getList(page, PAGE_SIZE, {
    requestKey: null,
    // pb.filter() puts the category into the filter safely (it comes from the URL)
    filter: category ? pb.filter("category.category = {:category}", { category }) : "",
    // by product number (Šifra), like the catalogue, so the order never jumps around.
    // Products with the same number (or none) are sorted by name.
    sort: "code,product_name",
  });
}

/** Up to 4 products marked "featured", the last edited first. */
export async function getFeaturedProducts() {
  const result = await pb.collection("products").getList(1, 4, {
    requestKey: null,
    filter: "featured = true",
    sort: "-updated",
  });
  return result.items;
}
