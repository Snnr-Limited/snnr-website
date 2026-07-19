# snnr-website

The official marketing website for **Snnr Limited** — a New Zealand-based software company specialising in AI, IoT, and cloud-native application development on Microsoft Azure.

## About the site

This is a lightweight, static single-page website that introduces Snnr Limited and the work we do. It covers:

- **Services** — AI-powered applications, IoT solutions, Azure cloud architecture, product development, rapid prototyping, and technical consulting.
- **Portfolio** — products currently in development, including RRM (Restaurant Regulation Management) and MPI compliance forms for cheesemakers and wine producers.
- **About** — background on the company and its founder, Sinan Nar (CEO & CTO, Microsoft Certified Azure Architect).
- **Careers** — opportunities for software engineers and interns.
- **Contact** — how to get in touch about projects, partnerships, or collaboration.

## Tech stack

- [Astro](https://astro.build/) for static site generation.
- Markdown content collections for homepage copy, service cards, products, careers, contact content, and blog posts.
- [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) via Google Fonts.

## Project structure

```
src/
├── components/       # Small reusable Astro components
├── content/          # Markdown content collections
│   ├── blog/         # Blog posts
│   ├── careers/      # Career cards
│   ├── contact/      # Contact copy and details
│   ├── products/     # Portfolio/product cards
│   ├── services/     # Service cards
│   └── site/         # Homepage, navigation, and footer copy
├── layouts/          # Shared page layout
├── pages/            # Astro routes
└── styles/           # Global CSS
```

## Running locally

Install dependencies and start the Astro dev server:

```bash
npm install
npm run dev
```

Build the static site:

```bash
npm run build
```

The generated site is written to `dist/`.

## Editing content

Most site content is Markdown-backed:

- Edit homepage metadata, navigation, hero copy, section headings, about stats, and footer text in `src/content/site/home.md`.
- Edit service cards in `src/content/services/*.md`.
- Edit portfolio cards in `src/content/products/*.md`.
- Edit career cards in `src/content/careers/*.md`.
- Edit contact details in `src/content/contact/contact.md`.
- Add blog posts in `src/content/blog/*.md`.

Blog posts are published automatically when `draft: false` is set in frontmatter.

## Deployment

GitHub Pages is deployed by `.github/workflows/deploy.yml` on pushes to `main`. The workflow installs dependencies, builds Astro, and uploads `dist/` with `actions/deploy-pages`.

The custom domain is preserved through `public/CNAME`, which Astro copies to `dist/CNAME` during the build.

## License

© Snnr Limited. All rights reserved.
