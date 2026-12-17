# Sadiq Balogun — Portfolio

Personal portfolio website built with plain HTML and CSS, hosted on Cloudflare Pages.

**Live site:** [sbalogun.com](https://sbalogun.com)

## Pages

- `index.html` — About (home): hero, focus areas, flagship demo, case studies, experience, skills, research, education, memberships, CV call to action
- `work.html` — list of case studies
- `case-study.html` — case study template (problem, constraints, approach, evaluation, failure cases, deployment, retrospective)
- `contact.html` — contact details

Shared styles live in `style.css` (Sadiq brand tokens as CSS custom properties); `script.js` draws the decorative cohort dot grid.

Placeholders in `[square brackets]` are still to be filled in.

The "Download CV" buttons are commented out until a CV is ready. To bring them back, add `resume.pdf` to the repo root and uncomment the blocks marked `CV hidden` in each page (the nav link in all four pages, and the CV box near the end of `index.html`).

## Previewing changes

Push to any branch other than `main` and Cloudflare Pages builds a preview at `<branch>.sbalogun.pages.dev` (the branch name is shortened and lower-cased; the exact link is shown in the Cloudflare dashboard and on the pull request). Merge into `main` to publish.

## Running locally

No build tools or dependencies needed. Just open `index.html` in your browser.

## Tech

- HTML5 & CSS3 (no frameworks)
- Instrument Serif, Instrument Sans and IBM Plex Mono via Google Fonts
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com): `main` deploys to sbalogun.com; every other branch gets a preview link
