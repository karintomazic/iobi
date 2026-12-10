import type { Metadata } from "next";
import { isLanguage, translations } from "@/app/data/translations";

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  const meta = translations[lang].meta;

  return {
    title: meta.productsTitle,
    description: meta.productsDescription,
    alternates: {
      languages: {
        sl: "/sl/products",
        en: "/en/products",
        de: "/de/products",
        "x-default": "/sl/products",
      },
    },
  };
}

// Only here for the metadata above (from when the page was a client component)
export default function ProductsLayout({ children }: LayoutProps<"/[lang]/products">) {
  return children;
}
