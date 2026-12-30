# FDE Academy

**A bilingual learning and reference site for forward deployed engineering.** FDE Academy brings together practical learning tracks, engineering concepts, tools, and field-informed judgment for people working across software, data, AI, enterprise delivery, and customer environments.

Visit [fdeacademy.com](https://fdeacademy.com).

## What you can explore

- **Learning tracks** covering AI engineering, business, data architecture, enterprise delivery, and software deployment.
- **Guided learning** with localized English and Simplified Chinese routes, lesson navigation, and reading progress cues.
- **Search and discovery** for finding lessons, topics, and tools.
- **Glossary and engineering judgment** references for shared terminology and practical decision-making.
- **Agent-friendly content** through Markdown content endpoints and generated `llms.txt` resources.

The site is generated as a static website with Astro and deployed to Cloudflare Pages.

## Tech stack

- [Astro](https://astro.build/) 5 with MDX
- React for interactive components
- TypeScript
- Pagefind for static site search
- Vitest and Playwright for automated tests
- Cloudflare Pages for deployment

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Setup

```bash
git clone <repository-url>
cd <repository-directory>
npm install
npm run dev
```

Astro prints the local development URL in the terminal, usually `http://localhost:4321`.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run check` | Run Astro and TypeScript diagnostics |
| `npm run validate:content` | Validate lesson content and frontmatter |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests with Vitest |
| `npm run test:e2e` | Run browser tests with Playwright |
| `npm run build` | Build the static site and generate the Pagefind search index |
| `npm run preview` | Preview the built site locally |

## Project structure

```text
src/
  components/   Shared UI and interactive components
  content/      Lessons, tracks, and glossary content
  data/         Navigation, tools, curriculum, and other site data
  layouts/      Shared page layouts
  pages/        Astro routes, including localized pages
  styles/       Global and feature-specific styles
scripts/        Content validation and project utilities
tests/          Unit and browser tests
docs/           Implementation notes and content coverage records
```

Lessons and track articles are primarily authored as Markdown or MDX under `src/content/`. Follow the existing files and content schemas when adding material.

## Deployment

The project builds to `dist/`, the output directory configured for Cloudflare Pages in `wrangler.toml`. Build locally with:

```bash
npm run build
```

Configure the Cloudflare Pages project to use the repository's standard npm install and build process, with `dist` as the output directory. The Astro sitemap uses the canonical site origin configured in `src/data/origin.ts`.

## Contributing

Issues and pull requests are welcome. For content changes, keep English and Simplified Chinese routes in mind and use the established content schema. Before opening a pull request, run the relevant checks for your changes; a useful full local pass is:

```bash
npm run validate:content
npm run check
npm run lint
npm test
npm run build
```

## License

No license has been specified yet. Unless a license is added to this repository, all rights are reserved by the copyright holder.
