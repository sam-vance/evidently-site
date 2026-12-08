# Evidently with Sam Vance: website

The website for **Evidently with Sam Vance**, a media project (YouTube video essays, YouTube Live and a monthly Substack newsletter) and consulting practice on poverty in America and the federal safety net.

Built with [Astro](https://astro.build).

## Pages

| URL | Source file |
|---|---|
| `/` | `src/pages/index.astro` |
| `/episodes` | `src/pages/episodes/index.astro` |
| `/episodes/<name>` | `src/pages/episodes/[slug].astro`, one page per episode file |
| `/live` | `src/pages/live.astro` |
| `/newsletter` | `src/pages/newsletter.astro` |
| `/about` | `src/pages/about.astro` |
| `/consulting` | `src/pages/consulting.astro` |

Shared pieces (nav, footer, subscribe band, episode cards, logo) are in `src/components/`, and site-wide styles are in `src/styles/global.css`.

## Adding or editing an episode

Each episode is a Markdown file in `src/content/episodes/`. Copy an existing one, change the details at the top, and write the summary underneath:

```markdown
---
title: "the benefits cliff, annotated."
date: 2026-03-25
format: "Video essay"        # or "YouTube Live" or "Short clip"
topic: ["SNAP", "TANF", "Medicaid"]
runtime: "27:46"
description: "Why a raise can leave a family worse off than before."
youtube_id: "abc123"         # optional
featured: false              # true puts it in the homepage feature slot
tint: blue                   # blue, red or cream
---

Summary text goes here.
```

## Running it locally

```bash
npm install
npm run dev       # preview at http://localhost:4321
npm run build     # builds the finished site into dist/
```

## Design reference

`design-reference/` holds the original HTML mockups, the designer brief and the build handoff notes (`HANDOFF.md`). The Astro site was built from them; they aren't part of the live site.
