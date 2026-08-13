# FReader Hugo Theme

Firefox Reader View–inspired theme for [Hugo](https://gohugo.io/).

## Installation

See the [repository README](https://github.com/your-username/freader#installation).

Quick local preview from the repo root:

```bash
hugo server -s exampleSite --themesDir ../themes
```

## Features

- Vertical reader toolbar with typography and theme panels
- Font size up to 128px (15 steps, matching Firefox Reader View)
- Mobile bottom-sheet panels with touch-friendly controls
- Light / dark / sepia / auto themes with custom color picker
- Listen (browser text-to-speech)
- SEO partials: canonical, Open Graph, JSON-LD, breadcrumbs
- Generated `llms.txt` output format for AI agent discovery

## Layouts

| Template | Use |
|----------|-----|
| `_default/baseof.html` | Page shell, toolbar, footer |
| `_default/single.html` | Blog posts and pages |
| `_default/list.html` | Section lists (e.g. blog index) |
| `index.html` | Home with recent posts |
| `404.html` | Not found page |

## Partials

- `reader-toolbar.html` — Reader controls
- `seo.html` — Meta tags, Open Graph, Twitter Card
- `jsonld.html` — Schema.org JSON-LD
- `breadcrumbs.html` — Visible breadcrumb trail

## Minimum Hugo version

0.112.0 (see `theme.toml`).

## License

MIT
