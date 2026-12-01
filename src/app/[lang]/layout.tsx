import "@/app/globals.css";
import { openSans, playfairDisplay } from "@/app/utils/fonts";
import { LanguageProvider } from "@/app/context/LanguageContext";
import Navigation from "@/app/components/navigation/Navigation";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLanguage, languages, translations } from "@/app/data/translations";
import { siteUrl } from "@/lib/site";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  const meta = translations[lang].meta;

  return {
    // Turns the relative URLs below (alternates, Open Graph image) into full ones
    metadataBase: new URL(siteUrl),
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
          {/* Hidden until a keyboard user presses Tab: lets them jump past the menu */}
          <a
            href="#content"
            className="sr-only rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-secondary shadow-md focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60"
          >
            {translations[lang].navigation.skipToContent}
          </a>
          <Navigation />
          <div id="content" className="pt-19">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
