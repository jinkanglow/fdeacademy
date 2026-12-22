# FDE Academy

## Bilingual foundation

The site provides locale-prefixed English and Simplified Chinese entry points at `/en/` and `/zh/`. Introductory lessons live under `src/content/lessons/<locale>/` and use a shared Astro content schema. The existing English curriculum remains available at `/tracks/` while the guided learning route is established under each locale.

Cloudflare Pages is the primary static deployment target (`dist/`); `wrangler.toml` records the Pages output directory. No backend or account features are part of this foundation.

## Reading experience

Locale pages include a responsive chapter sidebar, breadcrumb navigation, lesson reading metadata, previous/next links for reviewed lessons, chapter lesson cards, and a static workflow sequence. The two introductory lessons remain demonstration content and have not passed editorial review.

## Local development

```sh
npm install
npm run validate:content
npm run check
npm run build
```

See [M2 verification notes](docs/implementation/M2_VERIFICATION.md) for checks run in this workspace.
