# FReader

A [Hugo](https://gohugo.io/) theme with a **Firefox Reader View–inspired** reading experience — typography controls, themes, and a distraction-free layout for blogs and long-form content.

Includes a small **example site** in [`exampleSite/`](exampleSite/) so you can try it immediately.

## Preview

```bash
git clone https://github.com/hgp22/FReader.git
cd freader
hugo server -s exampleSite --themesDir ../themes
```

Open [http://localhost:1313](http://localhost:1313).

## Features

- Reader toolbar: font size (15 steps up to 128px), font family, weight, content width, line spacing
- Themes: auto, light, dark, sepia (+ custom colors)
- Text-to-speech via browser Speech Synthesis API
- Mobile-friendly panels (bottom sheet on small screens)
- SEO: canonical URLs, Open Graph, JSON-LD, breadcrumbs, sitemap, `robots.txt`
- AI-ready: dynamic [`llms.txt`](exampleSite/content/) at site root, RSS discovery
- Settings persisted in `localStorage` (Firefox Reader View–compatible key names)

## Requirements

- [Hugo](https://gohugo.io/installation/) **v0.112** or later (extended edition recommended)

## Installation

### Option A — Use this repo as a starter

```bash
git clone https://github.com/hgp22/FReader.git my-site
cd my-site
# Edit exampleSite/content/ and exampleSite/hugo.toml, then:
hugo server -s exampleSite --themesDir ../themes
```

When ready for production, set `baseURL` in `exampleSite/hugo.toml` and run:

```bash
hugo -s exampleSite --themesDir ../themes
```

Deploy the `exampleSite/public/` folder (or move `exampleSite/` to your project root if you prefer).

### Option B — Add the theme to an existing Hugo site

```bash
git submodule add https://github.com/hgp22/FReader.git themes/freader
```

In your `hugo.toml`:

```toml
theme = 'freader'
```

Copy or adapt settings from [`exampleSite/hugo.toml`](exampleSite/hugo.toml) (menu, permalinks, LLMS output format).

### Option C — Copy the theme folder

Copy `themes/freader/` into your project's `themes/` directory and set `theme = 'freader'`.

## Example site structure

```
exampleSite/
├── hugo.toml          # Site config (title, menu, SEO)
├── archetypes/        # Templates for `hugo new`
└── content/
    ├── _index.md      # Home page
    ├── about.md
    ├── contact.md
    └── posts/         # Sample blog posts
```

## Adding content

From the repo root:

```bash
# New page → /page-name/
hugo new -s exampleSite content/page-name.md

# New post → /posts/post-name/
hugo new -s exampleSite content/posts/my-article.md
```

Set `draft: false` and add a `description` in front matter for best SEO.

## Theme development

Edit files under `themes/freader/`. The dev server reloads on save:

```bash
hugo server -s exampleSite --themesDir ../themes
```

## Configuration

| File | Purpose |
|------|---------|
| `exampleSite/hugo.toml` | Site title, `baseURL`, menu, permalinks, params |
| `themes/freader/theme.toml` | Theme metadata for Hugo |

Key `[params]`: `description`, `author`, optional `og_image`.

## Reader settings

Preferences use Firefox Reader View–style keys (e.g. `reader.font_size`, `reader.color_scheme`) in browser `localStorage`.

## License

MIT — see [LICENSE](LICENSE).

## GitHub Pages

This repo includes a workflow (`.github/workflows/hugo.yml`) that builds the example site and deploys to GitHub Pages on every push to `main`.

The workflow uses `actions/configure-pages` with `enablement: true` to initialize Pages automatically on first run.

If deploy still fails with **404**:

1. Open **Settings → Pages** on the repo
2. Set **Build and deployment → Source** to **GitHub Actions**
3. Re-run the failed workflow from the **Actions** tab

Demo URL after success: **https://hgp22.github.io/FReader/**

Ensure the repository is **public** (free GitHub Pages on personal accounts requires a public repo).

## Contributing

Issues and pull requests are welcome. Please test changes with the example site before submitting.
