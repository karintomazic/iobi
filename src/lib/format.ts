import type { Language } from "@/app/data/translations";

export function formatPrice(price: number, language: Language): string | null {
  if (!price) return null;
  return new Intl.NumberFormat(language, { style: "currency", currency: "EUR" }).format(price);
}

// The product's number with zeros in front: 12 → "0012". null when it has no number yet.
export function formatProductCode(code: number): string | null {
  if (!code) return null;
  return String(code).padStart(4, "0");
}
