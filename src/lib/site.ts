// The address the site is published at, like "https://iobi.si" (no / at the end).
// The sitemap, robots.txt, the language links and the share pictures use it for
// their full URLs. They're built once, when the site is built, so a missing
// SITE_URL would quietly point them all to localhost. That's why a production
// build stops here instead. In development it falls back to localhost.
function getSiteUrl(): string {
  const url = process.env.SITE_URL;

  if (!url) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        'SITE_URL is missing. Set it to the site\'s address, like "https://iobi.si", in the build settings (Coolify: Environment Variables, "Available at Buildtime"). For a local build add SITE_URL=http://localhost:3000 to .env.local.',
      );
    }
    return "http://localhost:3000";
  }

  if (!/^https?:\/\/[^/]+$/.test(url)) {
    throw new Error(
      `SITE_URL "${url}" isn't right. It needs http:// or https:// and no / or page at the end, like "https://iobi.si".`,
    );
  }

  return url;
}

export const siteUrl = getSiteUrl();
