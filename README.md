# Caelum Portfolio — Free Next.js Portfolio Template

A premium, editorial portfolio website template for designers and developers, built with Next.js App Router, TypeScript, Tailwind CSS and selective Framer Motion interactions. It is free to download and adapt under the MIT licence — and it is the same site you are looking at, not a stripped-back demo.

> **Free portfolio website template:** clone it, download the ZIP, replace the sample content and publish your own portfolio. The README, central data files and content checklist are designed to make that straightforward.

**Live demo:** [caelum-portfolio.jawadiftikhar.com](https://caelum-portfolio.jawadiftikhar.com/) (once the custom domain is active)  
**Current Pages URL:** [jawadiftikhar-dev.github.io/caelum-portfolio](https://jawadiftikhar-dev.github.io/caelum-portfolio/)  
**Download:** [github.com/jawadiftikhar-dev/caelum-portfolio/archive/refs/heads/main.zip](https://github.com/jawadiftikhar-dev/caelum-portfolio/archive/refs/heads/main.zip)  
**Repository:** [github.com/jawadiftikhar-dev/caelum-portfolio](https://github.com/jawadiftikhar-dev/caelum-portfolio)  
**Built by:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

## Want it customized — or a full website built?

The template is free. If you want it turned into **your** portfolio, or you need a fully custom website with premium design, CMS, forms, booking, payments, analytics, APIs or other integrations, you can hire the developer directly:

- **Portfolio & contact:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)
- **All projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

Whether you want this template made yours, a new site designed from scratch, or an existing product improved end to end, start a conversation and I’ll tell you honestly whether I’m the right fit.

> **Important — sample content**
>
> This repository ships with a **fictional persona and fictional portfolio content** (Elias Caelum, the clients, projects, testimonials, roles, achievements and certifications) so that every page can be presented as a complete design. None of it describes a real person, company or credential.
>
> Replace the content in `src/data/` with your own verified information before publishing. See “Editing content” below. The project does not claim that this sample data is real.

---

## Design direction

A cool editorial portfolio built on a porcelain, electric-cobalt and acid-lime palette. Bricolage Grotesque carries the bold display voice, Instrument Serif supplies editorial italic accents, and Geist Sans / Geist Mono handle body copy and technical labels. The design language is deliberately sharper than a conventional agency site: square geometry, fine rules, visible grids, cropped photography, and occasional full-bleed dark “colophon” moments.

- **Light theme:** porcelain `#EEF0EA`, ink `#0B0F15`, cobalt `#1D3BFF`, acid lime `#D6FA4F`
- **Dark theme:** near-black `#090C11`, warm cream, softened cobalt `#8B9CFF`, lime `#D9FA5F`
- **Type:** Bricolage Grotesque (display), Instrument Serif (italic accents), Geist Sans (body), Geist Mono (labels)
- **Photography:** original project photography created for this portfolio, locally hosted as responsive WebP files for the case studies and journal
- **Motion:** native CSS transitions, marquee, counters, CSS carousel transitions, plus Framer Motion for route-level filtering, lightbox, accordion and timeline interactions
- **Signature details:** full-screen archive search, dark cobalt/lime footer, large editorial numerals, asterisk brand mark

## Pages

| Route | Description |
| --- | --- |
| `/` | Editorial hero with interactive spotlight, real project imagery, selected work, services, about, milestones, process, testimonials, journal, contact CTA |
| `/about` | Personal introduction, mission, values, journey, education preview, off-screen interests |
| `/services` | Service overview, engagement models, process and FAQ preview |
| `/services/[slug]` | Four full service detail pages |
| `/work` | All case studies with category, keyword and sort filtering |
| `/work/[slug]` | Six full case studies with challenge, approach, solution, outcome, metrics, quote and image lightbox gallery |
| `/skills` | Animated proficiency bars, tool stack, working principles |
| `/experience` | Interactive expandable career timeline, speaking, résumé CTA |
| `/education` | Degrees, certifications, speaking and learning philosophy |
| `/testimonials` | Filterable testimonial wall |
| `/resume` | One-page A4 résumé; screen, print and PDF share the same layout |
| `/search` | Dedicated keyboard-first archive search; no search JS on the homepage |
| `/free-portfolio-template` | Download page for this template with features, setup steps and structured data |
| `/blog` | Journal index with search and category filtering |
| `/blog/[slug]` | Six editorial articles with TOC, prose, sharing, related posts |
| `/blog/category/[category]` | Four category archive pages |
| `/contact` | Validated contact form, availability, direct contact, newsletter |
| `/faq` | Searchable, filterable accordion with deep links |
| `/privacy`, `/terms` | Full legal pages |
| `/404` | Custom not-found experience |
| `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/manifest.webmanifest` | Technical SEO routes |

## Tech stack

- Next.js 16 (App Router, Server Components by default)
- React 19 + TypeScript (strict)
- Tailwind CSS 4
- Framer Motion 15 (route-level interactive components only)
- Lucide React
- React Hook Form + Zod
- Custom lightweight toast system
- `sharp` for responsive WebP photography and brand assets
- Chrome / Edge headless printing for the one-page résumé PDF

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. If port 3000 is occupied:

```bash
npm run dev -- -p 3200
```

Production build (normal Next.js server):

```bash
npm run build
npm start
```

Quality checks:

```bash
npm run typecheck
npm run build
```

## GitHub Pages deployment

The live site is a fully static export deployed by `.github/workflows/deploy-pages.yml`.

```bash
npm run build:static
npm run preview:static
```

`build:static` detects the repository name and sets:

- `STATIC_EXPORT=true` — enables `output: "export"` and `trailingSlash`
- `NEXT_PUBLIC_STATIC_EXPORT=true` — tells the forms to use their static fallback
- `NEXT_PUBLIC_BASE_PATH=/caelum-portfolio` — project-site base path
- `NEXT_PUBLIC_SITE_URL=https://<owner>.github.io`

It temporarily moves the server-only POST API routes out of `src/app/` (static export only supports `GET` handlers), builds into `out/`, restores the routes, flattens Next's segment-cache payload filenames for static hosting, and writes `out/.nojekyll` so GitHub Pages serves the `_next` assets.

`preview:static` serves `out/` at the same `/caelum-portfolio/` path used by Pages:

<http://127.0.0.1:4173/caelum-portfolio/>

The workflow runs on every push to `main`, builds the static export, and deploys it with `actions/deploy-pages`.

### Custom domain

This project is prepared for `caelum-portfolio.jawadiftikhar.com`. Add these records at the DNS provider for `jawadiftikhar.com` (currently Cloudflare):

| Type | Name / host | Value / target | Proxy | TTL |
| --- | --- | --- | --- | --- |
| `CNAME` | `caelum-portfolio` | `jawadiftikhar-dev.github.io` | **DNS only** (grey cloud) | Auto / 3600 |

Do not add an `A` or `AAAA` record for this subdomain, and do not enable the Cloudflare orange-cloud proxy — GitHub Pages needs to validate the CNAME and issue its own TLS certificate.

Then:

1. Set the repository variable `CUSTOM_DOMAIN` to `caelum-portfolio.jawadiftikhar.com` (Settings → Secrets and variables → Actions → Variables).
2. Re-run the `Deploy to GitHub Pages` workflow. `build:static` reads `CUSTOM_DOMAIN`, switches the base path to `/`, sets `NEXT_PUBLIC_SITE_URL` to the custom domain and writes `out/CNAME`.
3. In Settings → Pages, set **Custom domain** to `caelum-portfolio.jawadiftikhar.com`, save, wait for the DNS check, then enable **Enforce HTTPS**.

Verify the record before switching:

```bash
nslookup caelum-portfolio.jawadiftikhar.com
```

It should resolve to GitHub Pages (`jawadiftikhar-dev.github.io`). The switch is intentionally opt-in so the current `github.io/caelum-portfolio` URL keeps working until DNS is ready.

### Forms on GitHub Pages

The normal `next start` build keeps the validated `/api/contact` and `/api/newsletter` route handlers. A static export has no server, so the deployed form uses a transparent fallback:

- Contact validates every field, then opens a prefilled email draft to `hello@eliascaelum.com`
- Newsletter validates the address, then opens a prefilled subscription email
- Both still announce the result with accessible inline states and toasts

For a production inbox or list provider, connect the API routes to Resend, Postmark, ConvertKit, Formspree or a webhook, and deploy the normal Next.js server build instead of the static export.

## Résumé and print

The résumé is designed as a real A4 sheet, not a fluid web page that happens to have print styles:

- `210mm × 297mm` sheet, with every internal measurement in container-query units
- One page at every screen size; the page scales as a single object rather than reflowing
- Screen colours are preserved in print with `print-color-adjust: exact`
- `@page { size: A4 portrait; margin: 0 }`
- The site header, footer, hero, actions and newsletter are hidden in print
- The downloadable PDF is produced by printing the actual `/resume/` page in headless Chrome/Edge, then validated as one A4 page

Regenerate the PDF after changing résumé content or styles:

```bash
npm run resume
```

The command rebuilds the static export, prints the page, verifies **1 page at 595 × 842 pt**, and writes `public/resume/elias-caelum-resume.pdf`. It uses a local Chrome or Edge installation; set `CHROME_PATH` or `EDGE_PATH` if auto-detection fails.

Printing from the browser (`Print this page`) uses the same CSS and produces the same one-page sheet.

## Performance notes

The homepage is designed to ship HTML and CSS, not a hydrated application:

- The homepage has **no hydrated app components**. The header, menu and footer are server-rendered; the menu is a native `<details>` element with a tiny inline progressive-enhancement script.
- Search lives on its own `/search/` page; the homepage downloads neither the search UI nor the search index.
- The contact, newsletter and toast clients exist only on pages that use forms. The footer newsletter is a plain mailto link.
- The previous animated cursor, scroll listeners, live clock, count-up stats and carousel state were removed. Their visual language is preserved with CSS, static content and native elements.
- The résumé remains a true A4 print sheet with its PDF generated from the live page.
- Photography is served as pre-generated responsive WebP variants; no runtime image-transform dependency.
- Static files are fingerprinted by Next.js and safe to cache for a year on Pages.
- CLS is 0. The one-page résumé is verified at exactly 595 × 842 pt.

### Image scripts

```bash
npm run variants  # generate 480/800/1200/1600 WebP variants
npm run assets    # generate OG image, favicons and brand icons
```

`ASSET-LICENSES.md` records the ownership and licences for the project photography, custom brand assets, icons and fonts.

## Editing content

All portfolio content lives in central data files:

| File | What to update |
| --- | --- |
| `src/data/site.ts` | Name, role, email, location, availability, social links, repository/credit links, biography, values, process, milestones, stats |
| `src/data/projects.ts` | Case studies, categories, results, scope, stack, image paths, gallery captions |
| `src/data/services.ts` | Service pages, deliverables, engagement details |
| `src/data/posts.ts` | Journal essays, categories, dates, reading time, images |
| `src/data/experience.ts` | Work history, education, certifications, speaking |
| `src/data/skills.ts` | Skill groups, levels, tools |
| `src/data/testimonials.ts` | Client quotes and attributions |
| `src/data/faqs.ts` | FAQ content and search keywords |
| `src/data/navigation.ts` | Header, menu and footer links |
| `src/lib/search.ts` | Global search index additions; loaded on demand |

When you change content, also review:

- `src/app/layout.tsx` — metadata and Person/WebSite JSON-LD
- `src/app/*/page.tsx` — page-level titles, descriptions and Open Graph metadata
- `src/app/resume/page.tsx` and `scripts/generate-resume.mjs` — the résumé sheet and PDF pipeline
- `siteConfig.repository` and `siteConfig.credits` in `src/data/site.ts` — the header/footer source links and author credit
- `src/app/manifest.ts`, `src/app/robots.ts`, `src/app/sitemap.ts` — deployment origin and base path

### Social links

`siteConfig.socials` points to the platform home pages, so no broken profile URLs are shipped. Replace each `href` with your own profile URL.

### Availability

The copy uses “Available for select projects” and “Booking new engagements for February 2027”. Change `siteConfig.availability` and the relevant page copy to match reality.

### Case studies and testimonials

The project names, results and quotes are sample content. Either replace them with verified work or remove the sections you cannot substantiate. Each quote is linked to a project through `projectSlug` in `src/data/testimonials.ts`.

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_BASE_PATH=
CONTACT_WEBHOOK_URL=
NEWSLETTER_WEBHOOK_URL=
```

- `NEXT_PUBLIC_SITE_URL` — public origin used for canonical URLs, sitemap, RSS, JSON-LD and Open Graph
- `NEXT_PUBLIC_BASE_PATH` — optional sub-path such as `/caelum-portfolio`; leave empty for a root domain
- `CONTACT_WEBHOOK_URL` / `NEWSLETTER_WEBHOOK_URL` — optional delivery endpoints for the server build
- `CUSTOM_DOMAIN` — optional build-time value used by `build:static` and the Pages workflow; setting it switches the build to a root custom domain and writes `out/CNAME`

`NEXT_PUBLIC_BASE_PATH` is applied to Next.js links automatically and to hand-authored image, manifest and PDF links through `withBasePath()` in `src/lib/utils.ts`.

## Licence

The source code is released under the [MIT License](LICENSE). The project photography, custom brand marks and icons are © 2026 Jawad Iftikhar; see [ASSET-LICENSES.md](ASSET-LICENSES.md). Fonts and third-party libraries keep their own licences.

## Need a custom build?

Want this template made yours, or a full website with premium design and integrations? Visit [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact), email [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com), or WhatsApp [+92 307 6987496](https://wa.me/923076987496). More work at [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects).

## Accessibility and SEO

- Semantic landmarks, skip link and focus-visible styles
- Keyboard-operable menus, dialogs, lightbox, accordions, filters and search
- Focus trapping and body scroll locking for dialogs
- Accessible names and live regions for form and toast feedback
- `prefers-reduced-motion` support across CSS motion, carousel, marquee and interactions
- Text contrast checked with Lighthouse (100 accessibility)
- Content remains visible without JavaScript
- Metadata API with canonical URLs, Open Graph/Twitter cards and `metadataBase`
- Person, WebSite, ProfessionalService, Service, CreativeWork, BlogPosting and FAQPage JSON-LD
- Generated `sitemap.xml`, `robots.txt` and RSS feed, with deployment paths included
- Static generation for all case studies, services, posts and categories

Latest local checks: **Accessibility 100, Best Practices 100, SEO 100**; CLS 0. Run Lighthouse on the deployed URL for the current performance profile. If you customize the homepage, re-check the number of hydrated client components and image sizes first.

## Folder structure

```
src/
  app/               routes, metadata, API endpoints
  components/        layout, home, cards, forms, UI primitives
  data/              central editable content
  fonts/             local Bricolage Grotesque, Instrument Serif and Geist files
  lib/               schemas, search index, SEO helpers, hooks, toast store, URL helpers
public/              images, icons, résumé PDF
scripts/             photography, variants, icons/OG, static Pages build and résumé PDF
.github/workflows/   GitHub Pages deployment
```

## Attribution and asset licences

All photography and custom brand artwork in this project were created for this portfolio by Jawad Iftikhar and are © 2026 Jawad Iftikhar, all rights reserved. They may not be reused, resold or redistributed without written permission. See [ASSET-LICENSES.md](ASSET-LICENSES.md) for the full asset inventory.

Bricolage Grotesque, Instrument Serif and Geist are licensed under the SIL Open Font License 1.1. Lucide icons are ISC licensed. All other libraries retain their respective licences.

Site design and implementation by [Jawad Iftikhar](https://www.jawadiftikhar.com).
