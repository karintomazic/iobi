import type { Metadata } from "next";
import HomeContent from "@/app/components/HomeContent";
import { getFeaturedProducts } from "@/lib/products";
import type { ProductRecord } from "@/lib/pocketbase";

// The title and description come from [lang]/layout.tsx
export const metadata: Metadata = {
  alternates: {
    languages: {
      sl: "/sl",
      en: "/en",
      de: "/de",
      "x-default": "/sl",
    },
  },
};

// The page is built ahead of time and built again at most every 5 minutes, so a product
// newly marked "featured" in PocketBase shows up on the home page within 5 minutes
export const revalidate = 300;

export default async function Home() {
  let featured: ProductRecord[] = [];
  try {
    featured = await getFeaturedProducts();
  } catch (error) {
    // the rest of the home page still works; the featured section is just hidden
    console.error("Error fetching featured products:", error);
  }

  return <HomeContent featured={featured} />;
}
