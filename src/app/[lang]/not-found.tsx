import NotFoundContent from "@/app/components/NotFoundContent";

// Shown for every unknown URL (see [...rest]/page.tsx) and whenever a page calls notFound().
// Next.js doesn't pass the language to this file, so the content is a client component
// that reads it from LanguageProvider.
export default function NotFound() {
  return <NotFoundContent />;
}
