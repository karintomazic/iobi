import Hero from "@/app/components/hero/Hero";
import FeaturedProducts from "@/app/components/FeaturedProducts";
import Categories from "@/app/components/categories/Categories";
import GardenGallery from "@/app/components/GardenGallery";
import CTABanner from "@/app/components/CTABanner";
import Footer from "@/app/components/Footer";
import type { ProductRecord } from "@/lib/pocketbase";

interface HomeContentProps {
  // loaded on the server by [lang]/page.tsx
  featured: ProductRecord[];
}

// Everything on the home page. A separate component from page.tsx, so Storybook can
// show it with fake products (it can't run page.tsx, which loads them on the server).
export default function HomeContent({ featured }: HomeContentProps) {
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
          <FeaturedProducts items={featured} />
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
