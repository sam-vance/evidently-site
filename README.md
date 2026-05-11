[README.md](https://github.com/user-attachments/files/27602768/README.md)
# evidently-site# Handoff: Evidently with Sam Vance — Website

## Overview
A six-page marketing site for **Evidently with Sam Vance** — a media brand (YouTube video essays, YouTube Live, monthly Substack newsletter) and consulting practice (state/local government, policy organizations) on poverty in America and the federal social safety net.

The site must serve two audiences in one identity without feeling split:
1. **Media viewers** (TikTok/YouTube audience → subscribe, watch, read)
2. **Consulting clients** (state/local government, policy orgs → hire Sam)

## About the Design Files
The files in this bundle are **design references created in HTML** — high-fidelity prototypes showing the intended look, content, and structure of every page. They are not production code to ship as-is.

Your job is to **recreate these designs in a real codebase** using whatever framework best fits the project. If you're picking from scratch, **Astro** is the recommended choice: this is a content site with shared nav/footer/subscribe-band chrome and a growing list of episodes/essays — Astro's static-with-islands model fits cleanly and keeps the HTML output near-identical to the reference. Next.js is fine too if you want SSR for dynamic data; Sveltekit also works.

The user has explicitly asked for:
- **Internal site linking** that works as a real site (already wired with relative hrefs — verify on the framework you pick)
- **A way to edit copy without touching code** — see "Authoring & CMS" below; this is the most important piece of the handoff

## Fidelity
**High-fidelity.** Colors, typography, spacing, layout, and copy are all final. Reproduce pixel-by-pixel using the codebase's chosen framework. The only intentional placeholders are:
- The square logo SVG (a faithful derivation of the locked square — should be swapped for the official SVG asset once delivered)
- Episode thumbnails (striped pattern stand-ins — replace with real artwork)
- Sam's portrait on /about (placeholder block — replace with photo)

## Pages

| Path | File | Purpose | Register |
|---|---|---|---|
| `/` | `index.html` | Homepage — hero, featured episode, 6-card grid, newsletter pull, subscribe band, consulting teaser, about strip | Blue hero → cream body → blue subscribe band |
| `/episodes` | `episodes.html` | Full episode archive with format + topic filters | Cream throughout |
| `/live` | `live.html` | Upcoming Thursday-night schedule + VOD archive | Cream |
| `/newsletter` | `newsletter.html` | Latest essay featured + running archive | Cream, editorial |
| `/about` | `about.html` | Sam's story, federal career, credentials | Cream warm |
| `/consulting` | `consulting.html` | Services, engagement model, client types, inquiry form | Cream-deep, policy-firm |

## Authoring & CMS (highest-priority decision)

The user asked: *"can I edit text directly in the site files, or will there be a third-party app for live editing?"*

Recommend one of these three paths and implement accordingly:

### Option A — Markdown content collections (recommended for Astro/Next)
- Episodes, essays, live streams live as Markdown/MDX files in `src/content/`
- Sam edits in any text editor (or directly on GitHub's web UI, which has a basic editor)
- Each entry has frontmatter: `title`, `date`, `format`, `topic`, `runtime`, `youtube_id`, `thumbnail`, `description`
- Page templates iterate the collection — no code edits to publish a new episode
- Free, no third-party dependency, version-controlled

### Option B — Headless CMS with a live editor (recommended if Sam wants a true GUI)
- **Sanity** or **Contentful** for structured content
- **Decap CMS** (formerly Netlify CMS) if you want a free, git-backed admin UI at `/admin` that commits to the repo on save
- Sam sees a real WYSIWYG; copy edits go live on next build/deploy

### Option C — Substack as source of truth for essays
- Newsletter essays already live on Substack. Use Substack's RSS feed to auto-populate `/newsletter`'s archive
- This kills duplicate authoring for essays; Sam writes once on Substack
- Combine with Option A for episodes (which live on YouTube anyway and could pull from YouTube API)

**My recommendation:** **Astro + Decap CMS** for episodes/essays metadata + **YouTube Data API** for episode list + **Substack RSS** for newsletter archive. Sam gets a `/admin` URL, edits in a browser, no code touched.

## Working forms

Two forms in the design — both need real backends:

1. **Newsletter subscribe** (homepage, every page above footer, /newsletter)
   - Post to Substack's subscription endpoint, or proxy via ConvertKit/Buttondown if Sam wants to move off Substack
2. **Consulting inquiry** (`/consulting`)
   - Fields: name, organization & role, email, free-text brief
   - Recommend: post to a serverless function (Vercel/Netlify) → email Sam directly, plus log to Airtable/Notion for tracking

## Data sources to wire up

| Section | Current state | Should pull from |
|---|---|---|
| Episode cards (all pages) | Hardcoded HTML | YouTube Data API v3 (channel uploads) + override layer for editorial titles/topics in Decap |
| Live schedule (`/live`) | Hardcoded HTML | YouTube live broadcast list, or manual Decap entries |
| Newsletter archive (`/newsletter`) | Hardcoded HTML | Substack RSS feed |
| Featured episode (homepage hero) | Hardcoded | Most recent YouTube upload, or pinned via Decap |
| Latest essay (`/newsletter` feature) | Hardcoded | Most recent Substack post |

## Design Tokens

```css
/* Colors — locked palette */
--blue:        #1845C8;  /* Deep Royal Blue — primary field */
--blue-deep:   #0F2E9E;  /* Hover/pressed for blue CTAs */
--blue-mid:    #2D5CE8;  /* Decorative — the giant background V */
--blue-tint:   #EEF2FC;  /* UI surfaces, hover states */
--blue-tint-2: #F5F7FE;  /* Even lighter surface */
--red:         #E8593C;  /* Warm Poppy Red — accent, CTA */
--red-deep:    #B8391C;  /* Hover/pressed for red CTAs, label text */
--red-tint:    #FAECE7;  /* Pull-quote / newsletter section background */
--cream:       #F5F0E8;  /* Body background, type on blue */
--cream-deep:  #E8E0D0;  /* Jump strip */
--cream-warm:  #EFE7D8;  /* Consulting section background */
--white:       #FAFAF8;  /* Almost-white surface */
--rule:        #D8DCF0;  /* Hairlines on blue tint */
--rule-cream:  #DDD3C0;  /* Hairlines on cream */
--ink:         #0B1F5E;  /* Body copy, deepest blue */

/* Typography */
--font-display: "Playfair Display", "Didot", Georgia, serif;  /* Working stand-in until bespoke face is drawn from logo letterforms */
--font-body:    "EB Garamond", Georgia, serif;

/* Type scale (px) */
H1 (page hero):        clamp(52, 6vw, 96)  /* Playfair 900, letter-spacing -0.035em, lowercase */
H1 (homepage hero):    clamp(44, 6.4vw, 84)
H2 (section head):     clamp(36, 4.4vw, 56) /* 800 */
H3 (card title):       22                   /* 700 */
Body:                  18                   /* EB Garamond */
Lede / italic:         19                   /* EB Garamond italic */
Label / metadata:      11                   /* italic, letter-spacing 0.22em, uppercase */
Button:                13                   /* letter-spacing 0.18em, uppercase, weight 600 */

/* Spacing */
Section vertical padding:  96px desktop / 64px mobile
Max content width:         1240px
Standard gutter:           32px desktop / 24px tablet / 20px mobile
Nav height:                72px

/* Misc */
Border-radius:        2px on buttons; 0 on most cards (sharp editorial feel)
Border-radius pills:  40px on filter chips
Hairline rules:       0.5px solid (visible because of the design density)
Transitions:          150ms ease — used on every hover state. No drop shadows. No gradients (except the giant background V uses --blue-mid against --blue).
Responsive breaks:    960px (tablet — drop to 2 col), 640px (mobile — drop to 1 col, hide nav links, show hamburger)
```

## Components inventory

Reusable across pages — should become real components in the chosen framework:

- **`<Nav>`** — sticky cream-translucent bar, horizontal logo lockup, 5 links + Subscribe CTA, mobile hamburger. Active state: full opacity + red underline.
- **`<Logo>`** — Square V mark (38×38, blue field, red V, blue hairline bisector) + "evidently" wordmark + italic "with Sam Vance" companion. Has light variant for blue backgrounds (cream V field, red V, cream type).
- **`<HeroBlue>`** — full-bleed blue panel with hero text + featured-card slot + giant background "V" letterform.
- **`<EpisodeCard>`** — thumbnail (with badge + title + runtime), meta line (format · date), card title. Three tints: blue, red, cream.
- **`<SectionHead>`** — label / H2 / right-aligned blurb / 0.5px bottom rule.
- **`<FilterBar>`** — pill chips with active state. Used on `/episodes` and `/newsletter` archive.
- **`<SubscribeBand>`** — blue band above footer. Headline + email form + meta items. Appears on every page.
- **`<ConsultingTeaser>`** (homepage) and **`<ConsultingServiceCard>`** — three numbered service cards (i. / ii. / iii.).
- **`<LiveCard>`** — calendar-style date block (red month / huge blue day / day-of-week) + content. Has `.archived` variant.
- **`<Footer>`** — blue, four columns, brand block left + three link cols.

## Interactions & Behavior

- **Nav**: sticky, 92% cream + backdrop-filter blur. Mobile breakpoint hides links → hamburger.
- **Subscribe CTA**: always present, always red. Anchors to `#subscribe` (or opens modal in production).
- **Hover states** (all 150ms ease):
  - Buttons: background darkens (red→red-deep, blue→blue-deep)
  - Outline buttons: fill on hover (cream/blue background appears, text inverts)
  - Episode cards: border darkens to blue, title color shifts to red-deep
  - Nav links: opacity 0.65 → 1, color → blue
  - Archive rows on `/newsletter`: background → blue-tint-2
- **No drop shadows. No gradients on UI elements.** Cards use 0.5px hairlines for separation.
- **Filter chips**: clicking activates state (blue background + cream text). Should filter the grid on `/episodes` and the archive list on `/newsletter`.
- **Forms**: validate email format; show success state inline; never redirect away.

## Logo system

The locked square logo (38×38px reference, scales to any size):
- Blue (#1845C8) square field
- Red (#E8593C) bold V mark filling the field
- 0.5px-wide blue hairline bisecting the V centerline (preserves blue field beneath — this is structural, do not remove)
- "evidently" wordmark overlaid in cream — lowercase, Playfair Black, letter-spacing -0.02em
- "with Sam Vance" companion in cream, italic, smaller, wide-tracked

**Horizontal lockup** (used in nav, footer, document headers):
- V mark on left as a 38×38 (or 32×32 compact) tile
- "evidently" wordmark right of it
- "with Sam Vance" sits inline as a smaller italic ampersand-companion

Both lockups need official SVGs from the brand designer. The current SVG in the prototype is a faithful derivation, not the locked file.

## Assets

| Asset | Status | Source |
|---|---|---|
| Square logo SVG (all colorways) | Placeholder derivation in code | Brand designer to deliver locked file |
| Horizontal lockup SVG | Derived in nav/footer markup | Brand designer P0 deliverable per brief |
| Sam Vance portrait | Placeholder block on `/about` and homepage | Photo session needed |
| Episode thumbnails | Striped pattern stand-ins | Generated per-episode for YouTube; pull thumbnail URL from YouTube API |
| Favicon (V mark at 16/32/48px) | Not generated yet | Derive from official SVG |
| OG / Twitter share images | Not generated yet | Per-page template using blue field + giant V + page title |

## SEO & Production Hygiene (not in mocks — add during implementation)

- Per-page `<title>` and `<meta description>` (templates exist but should be richer)
- OpenGraph + Twitter card meta on every page
- JSON-LD structured data for episodes (`VideoObject`) and essays (`Article`)
- `sitemap.xml` and `robots.txt`
- Per-episode and per-essay detail pages (currently the design only shows index pages — episodes link out to YouTube, essays link to Substack, but you may want internal landing pages for SEO)
- Analytics (Plausible recommended for the "no padding" brand voice)
- Form spam protection (Cloudflare Turnstile or honeypot)

## Files in this bundle

- `index.html`, `episodes.html`, `live.html`, `newsletter.html`, `about.html`, `consulting.html` — the six page references
- `styles.css` — all shared styles (token vars, components, responsive breakpoints)
- `evidently_designer_brief_v3.html` — the original brand/website brief (palette, type, voice, do/don't list)

## One-sentence brief

*Reproduce these six pages in a real framework with the locked blue-red-cream identity intact, wire episodes from YouTube and essays from Substack, give Sam a no-code path to edit copy, and stand up working subscribe and inquiry forms — without ever letting the consulting register feel like a different brand.*
