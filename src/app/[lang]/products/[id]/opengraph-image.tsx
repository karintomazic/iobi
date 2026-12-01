import { isLanguage, translations } from "@/app/data/translations";
import { getImageUrl } from "@/lib/pocketbase";
import { fileAsDataUrl, renderShareImage, shareImageSize } from "@/lib/share-image";
import { getProduct } from "./getProduct";

// The share picture for a product page: its name and its first photo.
export const size = shareImageSize;
export const contentType = "image/png";
export const alt = "IOBI";

export default async function ProductOpengraphImage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const t = translations[isLanguage(lang) ? lang : "sl"];
  const product = await getProduct(id);

  const firstImage = product?.product_image[0];
  const photo = firstImage
    ? getImageUrl(product, firstImage, "1200x0")
    : await fileAsDataUrl("public/img/hero_img2.jpg", "image/jpeg");

  return renderShareImage(product?.product_name ?? t.meta.ogTitle, t.footerText.tagline, photo);
}
