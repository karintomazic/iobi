# iobi

![Tests](https://github.com/karintomazic/iobi/actions/workflows/tests.yml/badge.svg)

Website and product catalogue for a family business in Benedikt, Slovenia, that makes
handcrafted concrete garden products: fountains, planters, gnomes, animals, statues and more.
Visitors can browse the products by category, open each product's own page, look through the
gallery and find the contact details. The site is in Slovenian, English and German.

**Status:** finished and tested, not deployed yet. The upgrade steps are in [`PLAN.md`](PLAN.md).

![iobi home page with the heading "Okrasni betonski izdelki za vaš dom" and photos of concrete garden statues](docs/screenshot.png)

## Features

- **Product catalogue** from PocketBase: 20 per page, a category filter, and the filter and page
  in the URL, so a filtered list can be shared or bookmarked
- **A page for every product** (`/sl/products/<id>`) with a photo lightbox, details and an
  inquiry button that opens an email with the product already in the subject
- **Three languages** in the URL (`/sl`, `/en`, `/de`), with `hreflang` links for search engines
- **Share pictures** made from code: one per language, and one per product with its name and photo
- **SEO:** a title and description on every page, `sitemap.xml` (including every product) and
  `robots.txt`
- **Accessible:** WCAG AA contrast in light and dark mode, a skip link, keyboard focus rings,
  proper heading levels and labels. axe checks every page in the tests.
- **Dark mode** that follows the visitor's system setting
- **Images** through `next/image`: resized for each screen and served as WebP/AVIF
- The client adds and edits products in the PocketBase admin panel, no code needed

## Tech stack

- **Next.js 16** (App Router, Server Components, `proxy.ts`) and **React 19**
- **TypeScript** in strict mode
- **Tailwind CSS v4**
- **PocketBase** as the backend and CMS, self-hosted with **Coolify**
- Headless UI (mobile menu), Swiper (product photos), PhotoSwipe (lightbox)
- **Tests:** Storybook 10 + Vitest, Mock Service Worker, Playwright, axe-core
- **CI:** GitHub Actions

## How it's built

A few decisions worth explaining:

- **The language is part of the URL.** Every page lives under `src/app/[lang]/`. `proxy.ts`
  sends visitors without a language to `/sl`, and the layout passes the language to a React
  context. Each language version is its own address, so search engines can index all three and a
  shared link opens in the same language.
- **One typed PocketBase client.** `src/lib/pocketbase.ts` creates the only client and types the
  collections, so `pb.collection("products")` returns `ProductRecord` objects.
- **Server Components where possible.** The product page loads its product on the server, so the
  title and share picture are in the HTML for search engines and link previews. Client
  components are only used where something is interactive: filters, the lightbox, the menu.
- **Translations in one typed file** (`src/app/data/translations.ts`). TypeScript reports a missing
  string in any of the three languages.

## Tests

| What                                                                                              | Tool                                                                                           | How many         |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------- |
| Every component and page renders, interactions work, no accessibility problems                    | Storybook stories run as tests in Chromium (Vitest), with fake products and MSW for the photos | 66               |
| Real user flows on the production build with the real PocketBase, on a desktop and a phone screen | Playwright                                                                                     | 72               |
| Accessibility of every page in light and dark mode                                                | axe-core in Playwright                                                                         | (included above) |

GitHub Actions runs lint, the type check, the format check, the stories and the end-to-end tests
on every push.

## Run it locally

You need Node.js 20.9 or newer.

Copy `.env.example` to `.env.local` and set your PocketBase address:

```bash
NEXT_PUBLIC_ENVIRONMENT=production
NEXT_PUBLIC_POCKETBASE_URL=https://your-pocketbase-url
```

Then:

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build && npm start   # production build
npm run lint                 # ESLint
npm run typecheck            # TypeScript
npm run storybook            # component library, http://localhost:6006
npm test                     # the Storybook tests
npm run test:e2e             # the Playwright tests (builds the site first)
```

### Your own PocketBase

1. Run `docker compose up` and create a superuser in the admin panel.
2. Go to **Settings → Import collections**, load `pocketbase/pb_schema.json` and turn on
   **"Merge with the existing collections"**.
3. Add the categories and some test products: `node scripts/seed-test-data.mjs`

### Deploying

Set `SITE_URL` to the site's address (for example `https://example.com`). The sitemap,
`robots.txt`, the `hreflang` links and the share pictures use it for their full URLs.
They're built together with the site, so it has to be available **at build time**. A
production build without it stops with an error instead of pointing everything to localhost.
