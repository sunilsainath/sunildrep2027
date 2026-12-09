# DREP Software Solutions

Multipage marketing site for DREP Software Solutions (header brand: **DREP**), with an interactive globe hero and a "Websites we've built" picture-rail gallery.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **React Router** for the multipage routes
- **Tailwind CSS v4** (CSS-first config, no `tailwind.config.js`)
- **shadcn/ui structure** (`components.json`, `src/components/ui`, `src/lib/utils.ts`)
- Brand palette: **#790B13 maroon + #FFF0DC cream**
- **Three.js + @react-three/fiber** for the interactive globe in the hero
- Site chrome styles live in `src/styles/site.css`; design tokens and Tailwind theme live in `src/index.css`

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the build
npm run typecheck  # tsc --noEmit
```

## Project layout

```
src/
  App.tsx                        # router + route table
  index.css                      # Tailwind import + shadcn theme tokens
  styles/site.css                # the custom DREP visual system (maroon + cream)
  components/
    Layout.tsx                   # topbar-free header, footer, meta, route effects
    Hero.tsx                     # home hero with the globe
    ServiceCard.tsx              # reusable service card
    ui/picture-rail-gallery.tsx  # the gallery component (shadcn-style)
    ui/orbit-delivery-hero.tsx   # 3D globe/courier scene (exports GlobeScene)
  pages/
    HomePage.tsx                 # hero, services preview, locations, callouts, CTA
    ServicesPage.tsx             # all services + process
    WorkPage.tsx                 # gallery of delivered sites
    PricingPage.tsx              # Launch / Growth / Scale
    FaqPage.tsx                  # FAQ
    ContactPage.tsx              # contact panel + lead form
    LocationPage.tsx             # reusable Hyderabad / Karimnagar SEO page
    NotFoundPage.tsx             # 404
  data/
    portfolio.ts                 # websites shown on the rail
    services.ts                  # service copy
    locations.ts                 # local SEO content for both cities
  lib/
    site.ts                      # menu, reveal, FAQ, form, scroll interactions
    utils.ts                     # cn() helper for shadcn components
public/
  brand/                         # logo mark, favicons, touch icon, OG image
  orbit/models/*.glb             # globe + courier models
  images/portfolio/*.jpg         # gallery artwork/screenshots
  sitemap.xml                    # all routes
  robots.txt                     # crawl + sitemap
  _redirects                     # Netlify SPA fallback
vercel.json                      # Vercel SPA fallback
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero globe, services preview, work/pricing callouts, final CTA |
| `/services` | All six services + the 4-step process |
| `/work` | Picture-rail gallery of the 10 delivered websites |
| `/pricing` | Launch, Growth and Scale plans |
| `/faq` | Owner questions |
| `/contact` | Free roadmap form and contact details |
| `/website-design-hyderabad` | Local SEO page targeting “best website makers in Hyderabad” |
| `/website-design-karimnagar` | Local SEO page targeting “best website makers in Karimnagar” |

Routing is client-side. `vercel.json` and `public/_redirects` rewrite unknown paths to `index.html` so
direct visits to `/services`, `/work`, etc. work on Vercel, Netlify and similar hosts. Static hosts without
rewrites need an equivalent SPA fallback.

## Local SEO

- The two location pages carry unique copy, an H1 with the exact target phrase, service-area chips, FAQs
  and internal links back to services, work, pricing and contact.
- Home, header/footer links and the footer location links all point at the location pages.
- Titles, descriptions, canonical URLs, Open Graph and Twitter tags update per route in `Layout.tsx`.
- `index.html` includes `LocalBusiness` / `ProfessionalService` and `WebSite` JSON-LD with
  `areaServed` Hyderabad, Karimnagar, Telangana and India, plus the 24/7 hours and offer catalogue.
- `public/sitemap.xml` lists every route; `robots.txt` points to it.
- Canonicals and the sitemap use **https://www.drep.in**. If the production domain changes, update
  `BASE_URL` in `src/components/Layout.tsx`, `index.html` and `public/sitemap.xml`.

## Contact form

The contact form posts **natively** to FormSubmit.co at `sunil@drep.in` (no AJAX, so no hanging fetch),
then returns to `/contact/?sent=1` where the success banner is shown. The first submission sends an
activation email to `sunil@drep.in` — click the “Activate Form” link once. Direct email and WhatsApp
links sit under the form as backups.

### Why `src/components/ui`?

shadcn/ui's CLI writes generated components to `components/ui` and imports them with the
`@/components/ui/...` alias (configured in `components.json` and `tsconfig.json`). Keeping that
convention means `npx shadcn@latest add …` drops new primitives in the right place and every
component uses one predictable import path. Without it, CLI-generated imports break and the
component tree drifts.

This project already has the matching alias:

```json
"paths": { "@/*": ["./src/*"] }
```

### Adding more shadcn components

```bash
npx shadcn@latest add button
```

The CLI reads `components.json` (`src/index.css`, `@/components`, `@/lib/utils`), so no extra setup is needed.

## Editing the "Websites we've built" rail

The gallery is driven entirely by `src/data/portfolio.ts` — it currently holds the 10 delivered sites
(Keystone, Podamaa, High IQ, IQ Workers, VINTEK, Srinivasula Seva Samstha, TicketBooks, Acres Properties,
STRIKE and Ayaan Institute), each linking to its live URL from the detail view.

1. Drop a portrait screenshot in `public/images/portfolio/` (1000 × 1250 works well on the rail).
2. Add an item:

```ts
{
  id: "my-new-site",
  title: "Business name",
  artist: "Website type",
  year: "2026",
  image: "/images/portfolio/my-new-site.jpg",
  url: "https://example.com",  // renders "Visit live site" in the detail view
  aspect: 0.8,                 // width ÷ height
  frame: "black",              // "black" | "oak" | "white"
  mat: false,                  // screenshots usually look best without a mat
  drop: 0.05,                  // hanging height offset
  tag: "example",              // short wall label under the frame
  details: ["What we shipped", "Result", "Timeline"],
}
```

The wall auto-switches from a hanging rail to a swipeable carousel when the frames no longer fit.
Clicking a frame lifts it into a detail view with a preview/front and a gallery-label back.

## Brand assets

The infinity/maze mark is in `public/brand/`:

- `drep-mark.png` — transparent maroon mark
- `drep-mark-cream.png` — mark on the cream background
- `favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`

The header and footer use `drep-mark.png` inside a cream rounded tile; `index.html` points the favicon
links at the PNG set. Replace those files (same names) to swap the logo everywhere.

## Notes

- The site is dark-only maroon; `html` carries the `.dark` class so the gallery's `dark:` styles apply.
- The gallery's colours come from `@theme` tokens in `src/index.css` (`--color-background`, `--color-card`,
  `--color-muted-foreground`, `--color-ring`, …), so restyling the site palette restyles the gallery too.
- The hero globe is the `GlobeScene` export from `orbit-delivery-hero.tsx`. It renders scene-only (no Orbit
  Delivery chrome), loads its models from `public/orbit/models`, and falls back to a message if the assets fail.
