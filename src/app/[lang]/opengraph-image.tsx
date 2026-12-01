import { isLanguage, languages, translations } from "@/app/data/translations";
import { fileAsDataUrl, renderShareImage, shareImageSize } from "@/lib/share-image";

// The share picture for every page (one per language, made at build time).
// Next.js adds the og:image tags to the pages by itself.
export const size = shareImageSize;
export const contentType = "image/png";
export const alt = "IOBI";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = translations[isLanguage(lang) ? lang : "sl"];
  const photo = await fileAsDataUrl("public/img/hero_img2.jpg", "image/jpeg");

  return renderShareImage(t.meta.ogTitle, t.footerText.tagline, photo);
}
