import { cache } from "react";
import { ClientResponseError } from "pocketbase";
import { pb } from "@/lib/pocketbase";

// Loads one product with its category. cache() makes generateMetadata and the page
// share one request instead of asking PocketBase twice.
export const getProduct = cache(async (id: string) => {
  try {
    return await pb.collection("products").getOne(id, {
      expand: "category",
      // The client is shared, and by default PocketBase cancels a request when the same
      // one starts again. On the server many visitors can ask at once, so turn that off.
      requestKey: null,
    });
  } catch (error) {
    if (error instanceof ClientResponseError && error.status === 404) {
      return null;
    }
    throw error;
  }
});
