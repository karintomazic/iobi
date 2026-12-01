import type { Metadata } from "next";
import Hero from "@/app/components/hero/Hero";
import FeaturedProducts from "@/app/components/FeaturedProducts";
import Categories from "@/app/components/categories/Categories";
import GardenGallery from "@/app/components/GardenGallery";
import CTABanner from "@/app/components/CTABanner";
import Footer from "@/app/components/Footer";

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

export default function Home() {
  return (
    <>
      <main>
        <section className="bg-surface dark:bg-gray-900">
          <Hero />
        </section>
        <section>
          <Categories />
        </section>
        <section>
          <FeaturedProducts />
        </section>
        <section>
          <GardenGallery />
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
