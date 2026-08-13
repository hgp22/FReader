# Example site

This folder is a minimal demo site for the FReader theme. It is the standard [Hugo theme exampleSite](https://gohugo.io/themes/creating/#readmemd) layout.

## Run locally

From the **repository root**:

```bash
hugo server -s exampleSite --themesDir ../themes
```

Or from this directory:

```bash
hugo server --themesDir ../themes
```

## Before deploying

1. Set your production URL in `hugo.toml` (`baseURL`).
2. Replace placeholder content in `content/`.
3. Build: `hugo --themesDir ../themes` (from this folder) or `hugo -s exampleSite --themesDir ../themes` (from repo root).

Output is written to `public/` inside this folder.
