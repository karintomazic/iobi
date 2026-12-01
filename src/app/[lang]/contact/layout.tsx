import type { Metadata } from "next";
import { isLanguage, translations } from "@/app/data/translations";

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  const meta = translations[lang].meta;

  return {
    title: meta.contactTitle,
    description: meta.contactDescription,
    alternates: {
      languages: {
        sl: "/sl/contact",
        en: "/en/contact",
        de: "/de/contact",
        "x-default": "/sl/contact",
      },
    },
  };
}

// Only here for the metadata above; the page itself is a client component
export default function ContactLayout({ children }: LayoutProps<"/[lang]/contact">) {
  return children;
}
