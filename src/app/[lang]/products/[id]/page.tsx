import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLanguage, translations } from "@/app/data/translations";
import ProductDetail from "./ProductDetail";
import { getProduct } from "./getProduct";
import Footer from "@/app/components/Footer";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/products/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const product = await getProduct(id);
  if (!isLanguage(lang) || !product) return {};

  return {
    // "absolute": the products layout's plain title stops the "%s | IOBI" template here
    title: { absolute: `${product.product_name} | IOBI` },
    description: translations[lang].meta.productsDescription,
    alternates: {
      languages: {
        sl: `/sl/products/${id}`,
        en: `/en/products/${id}`,
        de: `/de/products/${id}`,
        "x-default": `/sl/products/${id}`,
      },
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[id]">) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <>
      <main className="bg-surface dark:bg-gray-900">
        <ProductDetail product={product} />
      </main>
      <Footer />
    </>
  );
}
