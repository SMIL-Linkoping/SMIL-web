# SMIL — Företagsutveckling i Linköping

Official website for **SMIL** — the network for entrepreneurs and business leaders in Linköping.

**Live site:** [https://smil.se](https://smil.se)

SMIL provides access to leadership programs, networking events, and seminars in areas that support and develop your business. Members also gain opportunities to build new business relationships — both locally and globally — through networking meetups, activities, and workshops, working together to create one of Europe's leading entrepreneurial and innovation environments.

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static site generation)
- **CMS:** [Sanity](https://www.sanity.io/) (`@sanity/astro`, `@portabletext/to-html`, `astro-portabletext`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [astro-icon](https://github.com/natemoo-re/astro-icon) (`lucide` & `tabler`)
- **Hosting & Deployment:** [Cloudflare Workers](https://workers.cloudflare.com/) (static assets via `wrangler.jsonc`)
- **Language:** TypeScript

---

## Architecture & Publishing Flow

The website is built as a **fully static Astro site** (`dist/`) and hosted on **Cloudflare**.

Content (pages, events, board members, member directory, and site settings) is managed in **Sanity CMS**. Whenever content is updated and **Published** in Sanity, a webhook triggers a new Cloudflare build so the live site updates automatically without manual deploys. Code changes pushed to `main` (`git push`) also trigger an automatic build and deploy on Cloudflare.

---

## Local Development

### Prerequisites

- **Node.js** (v20+ recommended; Cloudflare builds on Node 24)
- **npm**

### Setup & Commands

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build the static site to ./dist
npm run build

# Preview the production build locally
npm run preview

# Run Astro type & template checks
npm run check
```

### Environment Variables

The Sanity `projectId` and `dataset` (`production`) are configured in `astro.config.mjs` for public read-only queries, so no `.env` file is required to run or build the site locally. If you configure private datasets or additional integrations in the future, store secrets in a local `.env` file (never commit real keys):

```env
# Optional example if private tokens are added later
# SANITY_API_TOKEN=your_sanity_token_here
```

---

## Project Structure

```text
├── public/                 # Static assets served at root (favicon.png)
├── src/
│   ├── assets/             # Optimized images (logo, OG image, etc.)
│   ├── components/
│   │   ├── bearnie/        # Avatar UI primitives
│   │   ├── evenemang/      # Event card component
│   │   ├── layout/         # Navbar & Footer
│   │   ├── seo/            # SEO meta tags & JSON-LD Schema
│   │   ├── ui/             # Reusable UI components (Button, Card, Pagination, etc.)
│   │   └── widgets/        # Page sections (Hero, Features, MembersList, People, etc.)
│   ├── config/             # Site configuration & navigation (site.ts)
│   ├── layouts/            # Base page layout (BaseLayout.astro)
│   ├── pages/              # File-based Astro routes
│   ├── styles/             # Global Tailwind CSS styles
│   ├── types/              # TypeScript declarations
│   └── utils/              # Helper utilities (classnames, focus-trap, Sanity image URL)
├── astro.config.mjs        # Astro, Sanity, Sitemap & Tailwind configuration
├── wrangler.jsonc          # Cloudflare Workers static assets configuration
└── package.json
```

---

## Created By

Designed and developed by **Anton Berglund** — [GitHub (@AntonWK)](https://github.com/AntonWK)

---

_Note: Originally based on the [Astro Starter Pro](https://github.com/devgelo-labs/astro-starter-pro) template by Angelo Pescetto | Devgelo, licensed under the [MIT License](./LICENSE)._
