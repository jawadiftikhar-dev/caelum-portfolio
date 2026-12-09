# Caelum Portfolio

A premium personal portfolio for a fictional independent design engineer, built with Next.js App Router, TypeScript, Tailwind CSS and selective Framer Motion interactions.

**Live:** [jawadiftikhar-dev.github.io/caelum-portfolio](https://jawadiftikhar-dev.github.io/caelum-portfolio/)  
**Source:** [github.com/jawadiftikhar-dev/caelum-portfolio](https://github.com/jawadiftikhar-dev/caelum-portfolio)  
**Built by:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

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
- **Photography:** locally hosted, responsive WebP photography from Unsplash for the sample case studies and journal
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
- next-themes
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

The implementation is designed around fast first paint:

- Server Components carry the page content; interactive islands are kept small.
- The full-screen search index is downloaded only when search is opened.
- The menu overlay is loaded only when opened.
- The home page avoids Framer Motion; remaining motion is CSS or native `requestAnimationFrame`.
- The hero pointer effect lives in a tiny client island while the hero content stays server-rendered.
- Header navigation and card links disable eager prefetching of heavy routes.
- Photography is served as pre-generated responsive WebP variants; no runtime image-transform dependency.
- Static files are fingerprinted by Next.js and safe to cache for a year on Pages.
- CLS is 0; the latest Lighthouse runs measured LCP around 1.1–2.0s on a local production build. Lighthouse TBT varies between runs under mobile CPU throttling.

### Image scripts

```bash
npm run images    # download the sample Unsplash photography
npm run variants  # generate 480/800/1200/1600 WebP variants
npm run assets    # generate OG image, favicons and brand icons
```

`public/images/CREDITS.md` lists the photography sources.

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

`NEXT_PUBLIC_BASE_PATH` is applied to Next.js links automatically and to hand-authored image, manifest and PDF links through `withBasePath()` in `src/lib/utils.ts`.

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

Latest local checks: **Accessibility 100, Best Practices 100, SEO 100**; LCP around 1.1–2.0s, CLS 0.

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

## Attribution

Photography is sourced from Unsplash under the Unsplash License; see `public/images/CREDITS.md`. Replace the sample photography with your own work before publishing. Bricolage Grotesque, Instrument Serif and Geist are licensed under the SIL Open Font License. All other libraries retain their respective licences.

Site design and implementation by [Jawad Iftikhar](https://www.jawadiftikhar.com).
