import type { MetadataRoute } from "next";
import { pb } from "@/lib/pocketbase";
import { siteUrl } from "@/lib/site";

// Served at /sitemap.xml. Lists every page with its three language versions,
// so search engines find all of them.
const pages = ["", "/products", "/gallery", "/contact"];

// Build the sitemap again at most once an hour, so new products show up
export const revalidate = 3600;

function entry(page: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${siteUrl}/sl${page}`,
    alternates: {
      languages: {
        sl: `${siteUrl}/sl${page}`,
        en: `${siteUrl}/en${page}`,
        de: `${siteUrl}/de${page}`,
      },
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Every product has its own page too. If PocketBase can't be reached,
  // still return the main pages.
  let productPages: string[] = [];
  try {
    const products = await pb.collection("products").getFullList({
      fields: "id",
      requestKey: null,
    });
    productPages = products.map((product) => `/products/${product.id}`);
  } catch (error) {
    console.error("Sitemap: could not load the products", error);
  }

  return [...pages, ...productPages].map(entry);
}
