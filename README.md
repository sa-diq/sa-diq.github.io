# Sadiq Balogun — Portfolio

Personal portfolio website built with plain HTML and CSS, hosted on Cloudflare Pages.

**Live site:** [sbalogun.com](https://sbalogun.com)

## Pages

- `index.html` — home: hero, evidence strip, services, flagship EV demo (interactive chart), case studies, how I work, about and experience, contact
- `work.html` — all projects
- `ev-demand-forecasting.html` — flagship case study (problem, data, approach, evaluation with caveats, deployment, reproduce, next steps)
- `contact.html` — contact details
- `script.js` — dot grid, scroll reveals, portrait fade-in and chart tooltips (all respect reduced motion)

Shared styles live in `style.css` (Sadiq brand tokens as CSS custom properties); `script.js` draws the decorative cohort dot grid.

Placeholders in `[square brackets]` are still to be filled in.

The "Download CV" buttons are commented out until a CV is ready. To bring them back, add `resume.pdf` to the repo root and uncomment the blocks marked `CV hidden` in each page (the nav link in all four pages, and the link in the About section of `index.html`).

## Previewing changes

Push to any branch other than `main` and Cloudflare Pages builds a preview at `<branch>.sbalogun.pages.dev` (the branch name is shortened and lower-cased; the exact link is shown in the Cloudflare dashboard and on the pull request). Merge into `main` to publish.

## Running locally

No build tools or dependencies needed. Just open `index.html` in your browser.

## Tech

- HTML5 & CSS3 (no frameworks)
- Instrument Serif, Instrument Sans and IBM Plex Mono via Google Fonts
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com): `main` deploys to sbalogun.com; every other branch gets a preview link

## Icons

Icons are inline SVGs from [Lucide](https://lucide.dev) (ISC licence); GitHub and LinkedIn marks are from [Tabler Icons](https://tabler.io/icons) (MIT), chosen because they match Lucide's 24px grid and outline style. There is no icon package to install: copy an icon's SVG from lucide.dev, add `class="icon"` and `aria-hidden="true"`, and set `width`/`height` (16 in small text, 18 inline, 26 for services and process stages). The stylesheet fixes the stroke at 1.5px for every size.

Each idea has one icon, reused wherever it appears: a service's icon also marks project cards in that category (for example, chart-line for machine learning, database for data engineering).
