"use client";

import Link from "next/link";
import Footer from "./Footer";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function NotFoundContent() {
  const { language } = useLanguage();
  const t = translations[language].notFound;

  return (
    <>
      {/* React puts this in the <head> */}
      <title>{`${t.title} | IOBI`}</title>

      <main className="bg-surface dark:bg-gray-900">
        <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center lg:py-32">
          <p className="font-display text-7xl font-bold text-secondary dark:text-primary-light">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl dark:text-white">
            {t.title}
          </h1>
          <p className="mt-4 text-base text-stone-600 dark:text-gray-300">{t.text}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={`/${language}`}
              className="rounded-full border-2 border-primary bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-secondary hover:bg-secondary"
            >
              {t.home}
            </Link>
            <Link
              href={`/${language}/products`}
              className="rounded-full border-2 border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-600 transition-colors duration-200 hover:border-primary hover:text-primary dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-primary-light dark:hover:text-primary-light"
            >
              {t.products}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
