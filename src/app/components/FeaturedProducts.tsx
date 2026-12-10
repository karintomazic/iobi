"use client";

import { Gallery } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import ImageWithLoader from "@/app/[lang]/products/ImageWithLoader";
import { type ProductRecord } from "@/lib/pocketbase";

interface FeaturedProductsProps {
  // loaded on the server by the home page ([lang]/page.tsx)
  items: ProductRecord[];
}

export default function FeaturedProducts({ items }: FeaturedProductsProps) {
  const { language } = useLanguage();
  const t = translations[language].featuredProducts;

  // no featured products (or PocketBase couldn't be reached): hide the whole section
  if (items.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-24 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-base font-semibold text-primary dark:text-primary-light">
              {t.subtitle}
            </p>
            <h2
              className={`mt-2 font-display text-4xl font-bold tracking-tight text-gray-900 dark:text-white`}
            >
              {t.title}
            </h2>
          </div>
          <Link
            href={`/${language}/products`}
            className="hidden rounded-full border-2 border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-600 transition-colors duration-200 hover:border-primary hover:text-primary sm:inline-flex dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
          >
            {t.viewAll}
          </Link>
        </div>

        <Gallery>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <ImageWithLoader key={item.id} item={item} />
            ))}
          </div>
        </Gallery>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href={`/${language}/products`}
            className="inline-flex rounded-full border-2 border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-600 transition-colors duration-200 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
          >
            {t.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
