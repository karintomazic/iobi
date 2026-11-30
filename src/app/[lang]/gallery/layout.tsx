import type { Metadata } from "next";
import { isLanguage, translations } from "@/app/data/translations";

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  const meta = translations[lang].meta;

  return {
    title: meta.galleryTitle,
    description: meta.galleryDescription,
    alternates: {
      languages: {
        sl: "/sl/gallery",
        en: "/en/gallery",
        de: "/de/gallery",
        "x-default": "/sl/gallery",
      },
    },
  };
}

// Only here for the metadata above; the page itself is a client component
export default function GalleryLayout({ children }: LayoutProps<"/[lang]/gallery">) {
  return children;
}
