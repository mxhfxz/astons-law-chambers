# Schema export — 2026-12-09

Live JSON-LD scraped from localhost (layout global + each page’s `<script type="application/ld+json">`).

| File | What |
|---|---|
| `index.json` | Page list + `@types` summary |
| `all-pages-schema.json` | Every path → full `jsonLd` payload |
| `pages/*.json` | One file per URL (path, types, full scripts) |

**50 pages.** Sitewide on every route: `LegalService` + `Person` + `WebSite` from `app/layout.tsx`.

Not included: `/styleguide` (chrome/schema suppressed). Older `schema/*.json` dumps are **not** this export.
