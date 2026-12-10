// The PocketBase address, the same way src/lib/pocketbase.ts builds it. Without it the
// product photos and the security policy below can't be set up, so stop with a clear
// message instead of a confusing "Invalid URL".
const pocketBaseUrl = process.env.NEXT_PUBLIC_POCKETBASE_URL;
if (!pocketBaseUrl) {
  throw new Error("NEXT_PUBLIC_POCKETBASE_URL is missing. Add it to .env.local");
}
const pocketBase = new URL(
  process.env.NEXT_PUBLIC_ENVIRONMENT === "dev"
    ? `${pocketBaseUrl}:${process.env.NEXT_PUBLIC_PB_LOCAL_PORT}`
    : pocketBaseUrl,
).origin;

const isDev = process.env.NODE_ENV === "development";

// Content Security Policy: the browser only loads things from this site, plus photos
// from PocketBase: the lightbox opens the big photos straight from it (img-src). The
// products themselves are loaded on the server, so the browser never calls its API. 'unsafe-inline' is needed for the
// scripts Next.js puts inside the page and for the inline styles of Swiper and the
// lightbox. The dev server also needs eval and a websocket for hot reload.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${pocketBase}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // no other site may show this one inside a frame (older browsers)
  { key: "X-Frame-Options", value: "DENY" },
  // the browser must trust the file types the server sends
  { key: "X-Content-Type-Options", value: "nosniff" },
  // other sites only see the domain a visitor came from, not the page
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // the site never needs these
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // always use https, for a year (browsers ignore this on http://localhost)
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // don't tell visitors which framework runs the site
  poweredByHeader: false,
  images: {
    // Product photos come from PocketBase. next/image only resizes images from
    // servers listed here.
    remotePatterns: [new URL(`${pocketBase}/api/files/**`)],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
