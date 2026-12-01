"use client";

import { useState, type SyntheticEvent } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/dist/photoswipe.css";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../data/translations";
import Image from "next/image";
import { lightboxPhoto, type LightboxPhoto } from "@/lib/lightbox";

export default function HeroImages() {
  const { language } = useLanguage();
  const alts = translations[language].imageAlts;

  const images = [
    {
      src: "/img/hero_img6.jpg",
      width: 524,
      alt: alts.hero6,
      className: "absolute top-4 left-4 w-40 h-52 rounded-3xl overflow-hidden shadow-lg -rotate-2",
    },
    {
      src: "/img/hero_img2.jpg",
      width: 1032,
      alt: alts.hero2,
      className: "absolute top-4 right-4 w-40 h-52 rounded-3xl overflow-hidden shadow-lg rotate-2",
    },
    {
      src: "/img/hero_img3.jpg",
      width: 524,
      alt: alts.hero3,
      className:
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-56 rounded-3xl overflow-hidden shadow-xl",
    },
    {
      src: "/img/hero_img4.jpg",
      width: 524,
      alt: alts.hero4,
      className:
        "absolute bottom-4 left-4 w-40 h-52 rounded-3xl overflow-hidden shadow-lg rotate-[1.5deg]",
    },
    {
      src: "/img/hero_img5.jpg",
      width: 524,
      alt: alts.hero5,
      className:
        "absolute bottom-4 right-4 w-40 h-52 rounded-3xl overflow-hidden shadow-lg rotate-[-1.5deg]",
    },
  ];

  const mobileImages = [
    {
      src: "/img/hero_img6.jpg",
      width: 524,
      alt: alts.hero6,
      className: "relative w-36 h-48 rounded-2xl overflow-hidden shadow-lg -rotate-1",
    },
    {
      src: "/img/hero_img2.jpg",
      width: 1032,
      alt: alts.hero2,
      className: "relative w-36 h-48 rounded-2xl overflow-hidden shadow-lg rotate-1 mt-6",
    },
  ];

  // What the lightbox needs about each photo, read when the photo has loaded
  const [photos, setPhotos] = useState<Record<string, LightboxPhoto>>({});

  // `width` is the real width of the photo file
  const handleLoad = (e: SyntheticEvent<HTMLImageElement>, src: string, width: number) => {
    const photo = lightboxPhoto(e, width);
    setPhotos((prev) => ({ ...prev, [src]: photo }));
  };

  return (
    <Gallery>
      {/* Desktop */}
      <div className="relative hidden h-[600px] flex-1 lg:block">
        {images.map((img) => (
          <div key={img.src} className={img.className}>
            <Item
              original={img.src}
              thumbnail={photos[img.src]?.placeholder}
              width={photos[img.src]?.width || img.width}
              height={photos[img.src]?.height || 698}
              cropped
            >
              {({ ref, open }) => (
                <Image
                  ref={ref}
                  onClick={open}
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="176px"
                  loading="eager"
                  onLoad={(e) => handleLoad(e, img.src, img.width)}
                  className="h-full w-full cursor-pointer object-cover transition-[filter] duration-200 hover:brightness-90"
                />
              )}
            </Item>
          </div>
        ))}
      </div>

      {/* Mobile */}
      <div className="flex justify-center gap-4 lg:hidden">
        {mobileImages.map((img) => (
          <div key={img.src} className={img.className}>
            <Item
              original={img.src}
              thumbnail={photos[img.src]?.placeholder}
              width={photos[img.src]?.width || img.width}
              height={photos[img.src]?.height || 698}
              cropped
            >
              {({ ref, open }) => (
                <Image
                  ref={ref}
                  onClick={open}
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="144px"
                  loading="eager"
                  onLoad={(e) => handleLoad(e, img.src, img.width)}
                  className="h-full w-full cursor-pointer object-cover transition-[filter] duration-200 hover:brightness-90"
                />
              )}
            </Item>
          </div>
        ))}
      </div>
    </Gallery>
  );
}
