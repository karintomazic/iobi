import { notFound } from "next/navigation";

// Catches every URL under /sl, /en and /de that no other page matches
// (e.g. /sl/abc) and shows [lang]/not-found.tsx with the normal menu.
export default function CatchAll() {
  notFound();
}
