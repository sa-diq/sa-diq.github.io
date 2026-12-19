# Sadiq Balogun — Portfolio

Personal portfolio, built with [Astro](https://astro.build) and hosted on Cloudflare Pages. Astro turns the files in `src/` into plain HTML pages when the site is built; visitors get static pages with no framework code.

**Live site:** [sbalogun.com](https://sbalogun.com)

## Where things live

| To change… | Edit |
|---|---|
| A project (text, status, links, metrics) | `src/content/projects/<project>.md` |
| A case study's write-up | the same file, below the `---` block (`.mdx` files) |
| Email, LinkedIn, GitHub, location, CV | `src/lib/site.ts` |
| Services and the "How I work" stages | `src/data/home.ts` |
| Hero, About, experience, education | `src/pages/index.astro` |
| Navigation and footer (all pages) | `src/layouts/Base.astro` |
| Colours, fonts, spacing | `src/styles/style.css` (tokens at the top) |
| Photo and other files served as-is | `public/` |

Pages: `/` (home), `/work/` (all projects), `/work/<project>/` (one per case study), `/contact/`.

## Adding or updating a project

Create a file in `src/content/projects/`. The file name becomes the web address of its case study (`ev-demand-forecasting.mdx` → `/work/ev-demand-forecasting/`). The smallest valid project:

```yaml
---
title: My new project
category: Machine learning        # or: Data engineering, AI & data tools, AI & LLM evaluation, Data science
status: in-progress                # planned | in-progress | complete
order: 6                           # position on the work page
summary: "One or two sentences on what it does and the headline result."
stack: [Python, scikit-learn]
links:
  - { label: Code, href: "https://github.com/sa-diq/my-new-project" }
---
```

What `status` does:

- **planned**: hidden everywhere. Use it to draft a project before it is ready.
- **in-progress**: listed on the work page, marked "In progress".
- **complete**: listed normally.

Optional extras, copied from an existing project:

- **`featured: true` plus a `card:` section** puts the project in "Case studies" on the home page. See `uk-sponsor-licence-tracker.md`.
- **`caseStudy: true` plus `intro`, `facts` and `glance`** publishes a full case study page from the text below the `---` block. See `ev-demand-forecasting.mdx`. Each `## Heading` starts a numbered section and appears in "On this page". Name the file `.mdx` if it uses the chart or other components.

If a required field is missing or misspelt, the build stops and says which file and which field.

## Previewing changes

Push to any branch other than `main` and Cloudflare Pages builds a preview at `<branch>.sbalogun.pages.dev` (the exact link is in the Cloudflare dashboard and on the pull request). Merge into `main` to publish.

To preview on your own computer (needs [Node.js](https://nodejs.org) 22 or later):

```bash
npm install
npm run dev
```

Then open http://localhost:4321. The page reloads as you save files. `npm run build` produces the finished site in `dist/`.

## Cloudflare Pages settings

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: set by `.node-version` (22)

## The EV chart data

The flagship chart and card sparkline are drawn from `src/data/ev-hourly.json`. It is built from the public sample file in [ev-ml-project](https://github.com/sa-diq/ev-ml-project) (`data/sample_demand.parquet`):

```bash
python scripts/build_ev_hourly.py path/to/ev-ml-project/data/sample_demand.parquet
```

The home page evaluation numbers (RMSE, baseline, MAE, and the % reduction calculated from them) are read from `metrics:` in `ev-demand-forecasting.mdx`. Change them there and every page updates.

## CV

The CV buttons are hidden. To show them, put `resume.pdf` in `public/` and set `cv: '/resume.pdf'` in `src/lib/site.ts`.

## Icons

`<Icon name="…" />` (in `src/components/Icon.astro`) draws icons from `src/lib/icons.ts`: [Lucide](https://lucide.dev) outline icons (ISC licence), plus GitHub and LinkedIn marks from [Tabler Icons](https://tabler.io/icons) (MIT), which match Lucide's grid and style. To add one, copy the elements inside an icon's `<svg>` on lucide.dev into `icons.ts`. Sizes: 16 in small text, 18 inline, 26 for services and process stages; the stroke is fixed at 1.5px for every size.

Each idea has one icon, reused wherever it appears: a category's icon (`src/lib/categories.ts`) marks its service and its project cards.

## Tech

- Astro 7 with MDX, static output, no client-side framework
- Hand-written CSS with design tokens as custom properties; about 60 lines of plain JavaScript (`public/script.js`) for the dot grid, scroll reveals, portrait fade-in and chart tooltips, all respecting reduced motion
- Instrument Serif, Instrument Sans and IBM Plex Mono via Google Fonts
