# IOBI upgrade plan

Website for IOBI, a small business in Benedikt, Slovenia, that makes decorative concrete
garden products. The goal is a site that's finished, fast and accessible, with clean,
tested code. It's also a portfolio project.

All work happens on the `redesign` branch and is merged into `main` when finished.

## Steps

- [x] **1. Clean up and fix the build**
  - [x] `next build` failed: `<a>` → `<Link>` for internal links, `<Suspense>` around `useSearchParams`
  - [x] Remove unused components, the unused font and the fake testimonials
  - [x] Mobile menu closes after a link is tapped
  - [x] PocketBase on Coolify (`iobipb.karintomazic.com`), schema in `pocketbase/pb_schema.json`
  - [x] `scripts/seed-test-data.mjs` for categories and TEST products
- [x] **2. Update libraries**
  - [x] Next 16, React 19, Tailwind v4, Headless UI 2, PocketBase SDK 0.29, Swiper 14,
        Photoswipe Gallery 4, Font Awesome 7, ESLint 9 (flat config)
  - [x] Remove unused packages
  - [x] Brand colours and fonts as Tailwind theme tokens
- [x] **3. TypeScript**
  - [x] Rename files to `.ts` / `.tsx`, strict mode
  - [x] Types for PocketBase records (`products`, `category`) and for the translations
  - [x] One PocketBase client in `lib/pocketbase.ts`
- [x] **4. Fix bugs**
  - [x] Pagination: clicking page 5 on page 1 goes to page 2
  - [x] Product cards show made-up size/weight ("50 × 30 × 25 cm", "12 kg") when the product has none
  - [x] Price format: "85,50 €", not "85.5 €"
  - [x] Homepage "featured products" should use the `featured` field, not the first 4
  - [x] Category and page in the URL, so Back and shared links work
  - [x] Race condition when switching categories quickly
  - [x] Hardcoded Slovenian or English text (footer, empty state, errors, "Poglej", image alt texts)
  - [x] English names missing in `navigation.json`
  - [x] Dark mode flash on load (theme is read from localStorage after the first paint)
  - [x] Contact details (phone, email, address, maps link) in one place instead of five
  - [x] PocketBase filter: use `pb.filter()` instead of putting the value straight into the string
- [x] **5. Languages in the URL** (`/sl`, `/en`, `/de`)
  - [x] Pages under `app/[lang]/`, `proxy.ts` sends URLs without a language to `/sl`
  - [x] Language comes from the URL, not localStorage: correct `<html lang>`, no language flash
  - [x] Every internal link keeps the language (header, footer, buttons, filters)
  - [x] Title, description and hreflang links per page and language
- [x] **6. Storybook and tests**
  - [x] Storybook 10 + Vitest + MSW (fake PocketBase), a story for every component
  - [x] Interaction tests (filters, pagination, mobile menu), axe accessibility checks
  - [x] Playwright end-to-end tests for the main flows (homepage → category → page 2,
        switching language, system dark mode), axe check on every page
  - [x] GitHub Actions: lint, type check, Vitest and Playwright on every push
- [x] **7. Accessibility, images, SEO**
  - [x] Contrast: primary `#7a9a6b` → `#5c7a4e`, secondary → `#4a6340` (small green text on
        the light green background), `stone-400` → `stone-500`/`600`, footer on `#4a6340`,
        `primary-light` for green text in dark mode. `color-contrast` is on again in Storybook
        and e2e (e2e checks light and dark mode)
  - [x] Heading levels: the products page has a hidden `<h2>` (category name) above the
        product cards' `<h3>`; contact card titles are plain text, not headings.
        `heading-order` is on again, so every axe rule runs in Storybook and e2e
  - [x] Labels for icon-only buttons (pagination arrows), names for the mobile menu and
        category `<nav>`
  - [x] Skip link ("Skoči na vsebino", jumps to `#content`), green focus ring on
        `:focus-visible`, translated `aria-label` for the main menu
  - [x] `next/image` for all images (resized, WebP/AVIF, lazy below the fold; PocketBase
        photos allowed through `images.remotePatterns` in `next.config.mjs`)
  - [x] Title and description per page (step 5)
  - [x] 404 page in all three languages (`[lang]/not-found.tsx`, `[lang]/[...rest]` catches
        unknown URLs), with a 404 status
  - [x] Gallery lightbox used 800x600 for every photo; now each has its real size
  - [x] `sitemap.xml`, `robots.txt` and a share image per language (`[lang]/opengraph-image.tsx`,
        built at build time with Playfair from `@fontsource/playfair-display`). Full URLs come
        from `SITE_URL` (`src/lib/site.ts`, defaults to localhost; since the Dec 2026 review a production build stops without it)
- [ ] **8. Finish**
  - [x] Product detail page `/sl/products/[id]`: photos with lightbox, details, inquiry and
        phone buttons, back link to the product's category, its own share picture, in the
        sitemap. Product names on the cards link to it
  - [x] README (features, stack, decisions, tests, how to run it) and a new screenshot
  - [x] Short product numbers ("Šifra: 0012") from a new `code` field instead of the
        PocketBase id; a hook numbers new products automatically
  - [ ] On the server: import the new schema, run `scripts/number-products.mjs`, add the hook
  - [ ] Deploy the frontend on Coolify, merge `redesign` into `main`
  - [ ] Set `SITE_URL` to the real domain on the server (sitemap, robots.txt, hreflang and
        og:image URLs use it; `metadataBase` in `[lang]/layout.tsx` reads it)
  - [ ] Delete the TEST products, the client adds the real ones
- [x] **9. Code review (Dec 2026)**, branch `fix/review`
  - [x] A production build stops without `SITE_URL` (it used to fall back to localhost)
  - [x] Security headers and a Content Security Policy in `next.config.mjs`
  - [x] Screen readers hear the selected category (`aria-pressed`) and page
        (`aria-current`, "Stran 2")
  - [x] Products sorted by Šifra; an old error message goes away after a good load
  - [x] One broken photo no longer hides a card's other photos; card photos open the
        lightbox with the keyboard too
  - [x] Products page and featured products load on the server, so they're in the HTML;
        the browser no longer calls the PocketBase API
  - [x] Tidy-ups: `npm audit fix` (dev tools), `PB_VERSION` really reaches the Docker build
        (0.40.6), share images only read `public/img`, comment typos

## Open decisions

- Real product photos and texts: from the client
