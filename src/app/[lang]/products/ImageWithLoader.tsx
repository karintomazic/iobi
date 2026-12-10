"use client";

import { useState, type SyntheticEvent } from "react";
import { Item } from "react-photoswipe-gallery";
import { useLanguage } from "@/app/context/LanguageContext";
import { translations } from "@/app/data/translations";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { getImageUrl as getProductImageUrl, type ProductRecord } from "@/lib/pocketbase";
import { formatPrice, formatProductCode } from "@/lib/format";
import { lightboxPhoto, type LightboxPhoto } from "@/lib/lightbox";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { contact } from "@/app/data/contact";
import Image from "next/image";
import Link from "next/link";

interface ImageWithLoaderProps {
  item: ProductRecord;
}

export default function ImageWithLoader({ item }: ImageWithLoaderProps) {
  const { language } = useLanguage();
  const t = translations[language].errors;
  const tp = translations[language].products;

  const images = item.product_image;

  const [loadingStates, setLoadingStates] = useState(() => images.map(() => true));
  const [photos, setPhotos] = useState<(LightboxPhoto | null)[]>(() => images.map(() => null));
  // one per photo: a photo that fails to load shows a message, the others still show
  const [errorStates, setErrorStates] = useState(() => images.map(() => false));

  const getImageUrl = (image: string) => getProductImageUrl(item, image);

  const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>, index: number) => {
    // The lightbox opens the 1200px wide copy
    const photo = lightboxPhoto(event, 1200);
    setPhotos((prev) => prev.map((p, i) => (i === index ? photo : p)));
    setLoadingStates((prev) => prev.map((s, i) => (i === index ? false : s)));
  };

  const handleImageError = (error: SyntheticEvent<HTMLImageElement>, index: number) => {
    console.error("Failed to load image", error);
    setLoadingStates((prev) => prev.map((s, i) => (i === index ? false : s)));
    setErrorStates((prev) => prev.map((s, i) => (i === index ? true : s)));
  };

  const price = formatPrice(item.price, "sl");
  const code = formatProductCode(item.code);
  const emailSubject = code ? `${item.product_name} - ${tp.productId}: ${code}` : item.product_name;

  return (
    <div className="group flex flex-col rounded-[20px] border border-stone-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="w-full overflow-hidden rounded-lg bg-stone-100 dark:bg-gray-700">
        <Swiper
          modules={[Navigation, Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={10}
          slidesPerView={1}
        >
          {images.map((image, index) => (
            <SwiperSlide key={image} className="bg-gray-100 dark:bg-gray-800">
              <Item
                original={getProductImageUrl(item, image, "1200x0")}
                thumbnail={photos[index]?.placeholder}
                width={photos[index]?.width || 1200}
                height={photos[index]?.height || 900}
                cropped
              >
                {({ ref, open }) =>
                  errorStates[index] ? (
                    <div className="flex h-[400px] w-full items-center justify-center text-gray-600 dark:text-gray-300">
                      <span>{t.imageLoad}</span>
                    </div>
                  ) : (
                    // a button, so the lightbox also opens with the keyboard
                    <button
                      ref={ref}
                      type="button"
                      onClick={open}
                      className="relative block h-[400px] w-full cursor-pointer"
                    >
                      {loadingStates[index] && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary dark:border-gray-600"></div>
                        </div>
                      )}
                      <Image
                        src={getImageUrl(image)}
                        alt={`${item.product_name} - ${tp.image} ${index + 1}`}
                        fill
                        sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"
                        className={`rounded-[16px] object-cover object-center transition-opacity duration-300 ${
                          loadingStates[index] ? "opacity-0" : "opacity-100"
                        }`}
                        onLoad={(e) => handleImageLoad(e, index)}
                        onError={(e) => handleImageError(e, index)}
                      />
                    </button>
                  )
                }
              </Item>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* flex-1 + mt-auto below: the price and button always sit at the bottom of the card */}
      <div className="mt-3 flex flex-1 flex-col px-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-[1.1rem] font-bold text-gray-800 capitalize dark:text-gray-100">
            <Link href={`/${language}/products/${item.id}`} className="hover:underline">
              {item.product_name}
            </Link>
          </h3>
          {code && (
            <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
              {tp.productId}: {code}
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-col gap-0.5">
          {item.size && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {tp.size}: <span className="text-gray-700 dark:text-gray-200">{item.size}</span>
            </p>
          )}
          {item.weight && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {tp.weight}: <span className="text-gray-700 dark:text-gray-200">{item.weight}</span>
            </p>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          {price && (
            <p className="text-lg font-semibold text-primary dark:text-primary-light">{price}</p>
          )}
          <a
            href={`${contact.emailLink}?subject=${encodeURIComponent(emailSubject)}`}
            className="rounded-lg bg-primary px-3 py-1.5 text-sm text-white transition-colors duration-150 hover:bg-secondary"
          >
            {tp.inquire}
          </a>
        </div>
      </div>
    </div>
  );
}
