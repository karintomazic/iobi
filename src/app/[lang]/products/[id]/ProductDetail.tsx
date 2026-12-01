"use client";

import { useState, type SyntheticEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import { faArrowLeft, faPhone } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/app/components/Icon";
import { useLanguage } from "@/app/context/LanguageContext";
import { isCategoryKey, translations } from "@/app/data/translations";
import { contact } from "@/app/data/contact";
import { formatPrice, formatProductCode } from "@/lib/format";
import { getImageUrl, type ProductRecord } from "@/lib/pocketbase";
import { lightboxPhoto, type LightboxPhoto } from "@/lib/lightbox";

export default function ProductDetail({ product }: { product: ProductRecord }) {
  const { language } = useLanguage();
  const t = translations[language];
  const tp = t.products;

  // What the lightbox needs about each photo, read when the photo has loaded
  const [photos, setPhotos] = useState<Record<string, LightboxPhoto>>({});

  const handleLoad = (event: SyntheticEvent<HTMLImageElement>, image: string) => {
    // The lightbox opens the 1200px wide copy
    const photo = lightboxPhoto(event, 1200);
    setPhotos((prev) => ({ ...prev, [image]: photo }));
  };

  // The back link goes to the product's category, or to all products
  const categoryKey = product.expand?.category?.category;
  let backLink = `/${language}/products`;
  let backLabel = t.categories.categories.allProducts;
  if (categoryKey && isCategoryKey(categoryKey)) {
    backLink = `/${language}/products?category=${categoryKey}`;
    backLabel = t.categories.categories[categoryKey];
  }

  const price = formatPrice(product.price, language);
  const code = formatProductCode(product.code);
  const emailSubject = code
    ? `${product.product_name} - ${tp.productId}: ${code}`
    : product.product_name;
  const hasDetails = code || product.size || product.weight || price;
  const inquiryLink = `${contact.emailLink}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
      <Link
        href={backLink}
        className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline dark:text-primary-light"
      >
        <Icon icon={faArrowLeft} className="h-3 w-3" />
        {backLabel}
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Photos: the first one large, the rest small below it. Click one for the lightbox. */}
        <Gallery>
          <div className="grid grid-cols-3 gap-3">
            {product.product_image.map((image, index) => (
              <Item
                key={image}
                original={getImageUrl(product, image, "1200x0")}
                thumbnail={photos[image]?.placeholder}
                width={photos[image]?.width || 1200}
                height={photos[image]?.height || 900}
                cropped
              >
                {({ ref, open }) => (
                  <button
                    ref={ref}
                    type="button"
                    onClick={open}
                    className={`relative overflow-hidden rounded-2xl bg-stone-100 dark:bg-gray-800 ${
                      index === 0 ? "col-span-3 aspect-4/3" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={getImageUrl(product, image)}
                      alt={`${product.product_name} - ${tp.image} ${index + 1}`}
                      fill
                      sizes={index === 0 ? "(min-width: 1024px) 600px, 100vw" : "200px"}
                      loading={index === 0 ? "eager" : "lazy"}
                      onLoad={(event) => handleLoad(event, image)}
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </button>
                )}
              </Item>
            ))}
          </div>
        </Gallery>

        {/* Details */}
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-gray-900 capitalize lg:text-5xl dark:text-white">
            {product.product_name}
          </h1>

          {hasDetails && (
            <dl className="mt-8 divide-y divide-stone-200 border-y border-stone-200 dark:divide-gray-700 dark:border-gray-700">
              {code && (
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600 dark:text-gray-400">{tp.productId}</dt>
                  <dd className="font-medium text-gray-900 dark:text-gray-100">{code}</dd>
                </div>
              )}
              {product.size && (
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600 dark:text-gray-400">{tp.size}</dt>
                  <dd className="font-medium text-gray-900 dark:text-gray-100">{product.size}</dd>
                </div>
              )}
              {product.weight && (
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600 dark:text-gray-400">{tp.weight}</dt>
                  <dd className="font-medium text-gray-900 dark:text-gray-100">{product.weight}</dd>
                </div>
              )}
              {price && (
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600 dark:text-gray-400">{tp.price}</dt>
                  <dd className="text-lg font-semibold text-secondary dark:text-primary-light">
                    {price}
                  </dd>
                </div>
              )}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={inquiryLink}
              className="rounded-full border-2 border-primary bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-secondary hover:bg-secondary"
            >
              {tp.inquire}
            </a>
            <a
              href={contact.phoneLink}
              className="inline-flex items-center gap-2 rounded-full border-2 border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-600 transition-colors duration-200 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-primary-light dark:hover:text-primary-light"
            >
              <Icon icon={faPhone} className="h-3 w-3" />
              {t.navigation.callUs}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
