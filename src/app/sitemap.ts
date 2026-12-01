import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Served at /sitemap.xml. Lists every page with its three language versions,
// so search engines find all of them.
const pages = ["", "/products", "/gallery", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${siteUrl}/sl${page}`,
    alternates: {
      languages: {
        sl: `${siteUrl}/sl${page}`,
        en: `${siteUrl}/en${page}`,
        de: `${siteUrl}/de${page}`,
      },
    },
  }));
}
