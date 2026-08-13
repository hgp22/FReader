---
title: "Building with Hugo"
date: 2026-07-20
author: "FReader"
description: "How file-based routing makes adding content effortless."
---

Hugo generates static sites from Markdown files. Each file in `content/` becomes a page, and the URL is determined by its path and name.

## File name to URL

| File | URL |
|------|-----|
| `content/about.md` | `/about/` |
| `content/posts/hello-world.md` | `/posts/hello-world/` |

No database, no CMS — just files in a folder. Edit Markdown, run `hugo server`, and see changes instantly.

## Front matter

Posts support optional metadata in YAML front matter:

```yaml
---
title: "Post Title"
date: 2026-07-27
description: "Short excerpt for list pages"
draft: false
---
```

Set `draft: true` to hide a post from production builds, or use `hugo server -D` to preview drafts locally.
