import "@/app/globals.css";
import { openSans, playfairDisplay } from "@/app/utils/fonts";
import { LanguageProvider } from "@/app/context/LanguageContext";
import Navigation from "@/app/components/navigation/Navigation";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLanguage, languages, translations } from "@/app/data/translations";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  const meta = translations[lang].meta;

  return {
    title: {
      template: "%s | IOBI",
      default: meta.homeTitle,
    },
    description: meta.homeDescription,
  };
}

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} className={`${openSans.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans">
        <LanguageProvider language={lang}>
          <Navigation />
          <div className="pt-19">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}
