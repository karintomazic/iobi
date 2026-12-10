# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

The site is being upgraded step by step. **See `PLAN.md`** for what's done, what's next
and the known bugs. Some of the details below change as the plan moves on, so check them
against the code.

## Stack

- **Frontend**: Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4
- **Backend**: PocketBase (the admin panel shows v0.42.2, SDK `pocketbase` 0.29), hosted on
  Coolify. The local Docker one uses 0.40.6, the newest on GitHub releases (`PB_VERSION`).
- **Language**: TypeScript, strict mode. No JavaScript in `src` (`allowJs` is off).
- **Libraries**: Headless UI 2 (mobile menu dialog), Swiper (product image slider),
  react-photoswipe-gallery (lightbox), Font Awesome 7 (icons)

## Development

```bash
npm run dev        # http://localhost:3000
npm run build
npm run lint       # eslint . (flat config in eslint.config.mjs)
npm run typecheck  # next typegen (LayoutProps, PageProps) + tsc --noEmit
npm run format     # prettier --write .
npm run storybook  # http://localhost:6006
npm test           # every story as a test (Vitest + Playwright Chromium)
npm run test:e2e   # end-to-end tests in e2e/ (builds the site, runs it on port 3100)
```

### Storybook and tests

- Every component has a `*.stories.tsx` next to it. Pages are under "Pages/" in Storybook.
- `.storybook/preview.tsx` wraps every story like `[lang]/layout.tsx` does: fonts and
  `LanguageProvider`. The "Language" menu in the toolbar switches sl/en/de.
- Stories never call the real PocketBase. Pages load their products on the server, so
  stories pass the fake data from `src/mocks/pocketbase.ts` in as props (7 categories,
  25 "Testni izdelek" products). Storybook can't run async server components, so a page
  that loads data has a separate component for its content (`ProductsView`, `HomeContent`)
  and the stories show that. MSW only answers the photo requests, with photos from
  `public/img`; the file name `missing.jpg` always fails.
- `npm test` runs each story in Chromium: it must render, pass its `play` function and pass
  the axe accessibility check (all rules on).
- URL changes are tested through the mocked router: `getRouter().push` from
  `@storybook/nextjs-vite/navigation.mock`.
- `e2e/` has the Playwright tests. They click through the production build with the **real**
  PocketBase (read only), on a desktop and a phone screen. They only rely on things that stay
  true when products are added (e.g. "živali" has more than 20 products). They also run axe on
  every page in light and dark mode.
- `.github/workflows/tests.yml` runs lint, typecheck, format check, `npm test` and
  `npm run test:e2e` on every push. The PocketBase address is set in the workflow (it's public).

### PocketBase

Development uses the hosted PocketBase at `https://iobipb.karintomazic.com` (admin at `/_/`).
`.env.local` (not in git):

```
NEXT_PUBLIC_ENVIRONMENT=production
NEXT_PUBLIC_POCKETBASE_URL=https://iobipb.karintomazic.com
```

With `NEXT_PUBLIC_ENVIRONMENT=dev`, the code adds `NEXT_PUBLIC_PB_LOCAL_PORT` to the URL.
That's for a local Docker PocketBase (`docker compose up`), which isn't used right now.

- `pocketbase/pb_schema.json`: the collections. Import it with **Settings → Import collections**,
  and always turn on **"Merge with the existing collections"**. Without it, PocketBase deletes
  every collection not in the file, including the system ones.
- `scripts/seed-test-data.mjs`: adds the 7 categories and 3 TEST products. It asks for a
  superuser login: `node scripts/seed-test-data.mjs`.
- `scripts/import-products.mjs`: adds the real products from `scripts/products-import.json`
  (name, category, photo numbers) with photos from a folder of web-sized copies. Price, size
  and weight are left empty for the client to fill in. Same login, skips existing names.
- `scripts/number-products.mjs`: gives every product without a `code` the next number,
  category by category (TEST products skipped). `--dry-run` only prints the list. Same login.
- Never change records in the hosted PocketBase without asking. The client will add the
  real products there.

## Architecture

### PocketBase client and types

`src/lib/pocketbase.ts` holds the one PocketBase client (`pb`) the whole app uses, the record
types (`ProductRecord`, `CategoryRecord`) and `getImageUrl()`. `pb.collection("products")` is
typed, so results come back as `ProductRecord`. When a collection gets a new field, add it to
the record type there. Never create another `new PocketBase(...)`.

### PocketBase collections

- `category`: `category` (text, unique). The key used in URLs and translations:
  `fontane, korita, palcki, zivali, angelcki, kipci, stebri`
- `products`: `product_name` (text, required), `code` (whole number, unique when set),
  `product_image` (files, up to 10, thumbs 600x0 and 1200x0), `price` (number), `size`
  (text), `weight` (text), `category` (relation, required), `featured` (bool)

`code` is the product number (numbered by the script below, the client can change it), shown as "Šifra: 0012" (`formatProductCode()` in
`src/lib/format.ts`). It's hidden when empty (0); the PocketBase record id is never shown,
it's only used in URLs. `pocketbase/pb_hooks/product-code.pb.js` gives a new product the next
free number when the client leaves `code` empty. It runs on the server, so it has to be copied
into PocketBase's `pb_hooks` folder there.

Rules: everyone can read, only superusers can write.

### Pages

All under `/[lang]` (see i18n):

- `/sl`: Hero, Categories, FeaturedProducts, GardenGallery, CTABanner, Footer (in
  `components/HomeContent.tsx`). `page.tsx` loads the featured products on the server and is
  built again at most every 5 minutes (`revalidate = 300`).
- `/sl/products`: products from PocketBase, 20 per page, filter and page in the URL
  (`?category=<key>&page=2`). `page.tsx` reads them and loads the products on the server
  for every visit (`src/lib/products.ts`), so they're in the HTML. `ProductsView.tsx` handles
  the clicks: it only changes the URL, inside `startTransition`, and shows the gray boxes
  until the server sends the new page. The browser never calls the PocketBase API, only
  loads photos from it
- `/sl/products/[id]`: one product (PocketBase record id). A server component: `getProduct()`
  loads it with `expand: "category"` (404 if it doesn't exist), `ProductDetail.tsx` shows it,
  and `opengraph-image.tsx` makes its share picture. Server-side PocketBase requests need
  `requestKey: null`, otherwise the shared client cancels requests that run at the same time
- `/sl/gallery`: static images from `public/img/`
- `/sl/contact`: contact details and the map link
- Any other URL (`/sl/abc`): `[lang]/[...rest]/page.tsx` calls `notFound()`, which shows
  `[lang]/not-found.tsx` (content in `components/NotFoundContent.tsx`) with a 404 status

### i18n

The language is the first part of the URL: `/sl`, `/en`, `/de`. All pages live in
`src/app/[lang]/`, and `[lang]/layout.tsx` checks it with `isLanguage()` (`notFound()` otherwise)
and passes it to `LanguageProvider`. `src/proxy.ts` redirects URLs without a language to `/sl`
(and keeps the `?query`). There's no localStorage.

- UI strings are in `src/app/data/translations.ts`, keyed by `sl`, `en`, `de`. Use them with
  `translations[language].section`, where `language` comes from `useLanguage()`.
- Internal links need the language: ``href={`/${language}/products`}``. Menu labels and hrefs
  (without the language) are in `src/app/data/navigation.json`.
- `changeLanguage()` swaps the first part of the current URL and keeps the `?query`.
- Titles and descriptions are in `translations[lang].meta`. Client pages (gallery, contact)
  get them from a small `layout.tsx` next to them, because client components can't export
  metadata. The products page has one too, from when it was a client page. Each page also lists its three language versions (`alternates.languages`).
- `src/app/sitemap.ts` and `robots.ts` serve `/sitemap.xml` and `/robots.txt`. A new page
  needs adding to the sitemap's list. `[lang]/opengraph-image.tsx` draws the share image
  (one per language), drawn by `renderShareImage()` in `src/lib/share-image.tsx`. Full URLs use
  `SITE_URL` from `src/lib/site.ts` (a production build stops without it; dev uses localhost). The sitemap also lists every product (rebuilt hourly).
- Before using a string from outside (URL, PocketBase) as a key, check it with `isLanguage()`
  or `isCategoryKey()`.

### Styling

- Tailwind v4 config lives in `src/app/globals.css` (there's no `tailwind.config.js`).
- Theme tokens: `bg-primary`, `text-secondary`, `bg-accent`, `bg-surface` (light green page
  background). Use them instead of hex codes.
- Contrast (axe checks it): small green text on `bg-surface` uses `text-secondary`, since
  `text-primary` is only 4.2:1 there. Green text needs `dark:text-primary-light` in dark mode.
  Gray text: at least `stone-500` on white, `stone-600` on `bg-surface`.
- Keyboard: `globals.css` draws a green ring on `:focus-visible`. Don't remove outlines with
  `outline-none`. `[lang]/layout.tsx` has the skip link and wraps every page in `#content`.
- Fonts: `font-sans` (Open Sans, body) and `font-display` (Playfair Display, headings). They
  come from `next/font` in `src/app/utils/fonts.ts`.
- Dark mode follows the visitor's system setting (`prefers-color-scheme`), Tailwind v4's
  default for `dark:`. There's no toggle button, no script and nothing in localStorage.
- Icons: use `src/app/components/Icon.tsx`, not `FontAwesomeIcon` directly. It turns off Font
  Awesome's own CSS, which globals.css loads in Tailwind's base layer instead.

### Product images

Use `getImageUrl(product, fileName, thumb?)` from `src/lib/pocketbase.ts`. Don't build file
URLs by hand. Product cards use Swiper for several images and Photoswipe for the lightbox.

Lightbox (`<Item>` from react-photoswipe-gallery): call `lightboxPhoto()` from
`src/lib/lightbox.ts` in the thumbnail's `onLoad`, and pass its `width`, `height` and
`placeholder` (as `thumbnail`). Add `cropped` when the thumbnail uses `object-cover`.
PocketBase photos open the `1200x0` copy. Without this the opening zoom jumps or shows an
empty box, and photos open smaller than they are (PhotoSwipe never shows more than `width`).

All images use `next/image` (`<img>` gives a lint warning). Images in a box sized by CSS use
`fill` + `sizes`, and the box needs `relative` (or `absolute`). `next.config.mjs` allows
images from the PocketBase address (`/api/files/**`), built like `src/lib/pocketbase.ts` does,
so the local Docker port is included too.

### Security headers

`next.config.mjs` sends security headers on every page, including a Content Security Policy:
scripts, styles, fonts and requests only from the site itself, images also from PocketBase.
A new outside resource (an embedded map, analytics, a font from a CDN) needs adding there,
or the browser blocks it. `e2e/security.spec.ts` fails if the policy blocks anything.
