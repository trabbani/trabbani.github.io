# trabbani.dev

Personal site. Astro 5, built and deployed by GitHub Actions to GitHub Pages on every push to `main`.

## Add a post
Create `src/content/posts/<slug>.md`:

```md
---
title: Where should the warehouse go?
date: 2026-12-16
summary: One line for the post list.
status: wip        # draft (hidden) | wip (shows a "work in progress" tag) | done
youtube: VIDEO_ID  # optional: embeds the film at the top
---
Body in Markdown.
```

Small images go next to it or in `public/`. Films go on YouTube and are embedded; large media stays in Dropbox. Nothing over a few MB belongs in this repo.

## A fully custom page
Anything under `public/` is served as-is. A hand-designed page at `public/courses/convex/index.html` is served at `https://trabbani.dev/courses/convex/`.

## Local preview
`npm install && npm run dev`

## Domain
`trabbani.dev` is registered in Google Cloud Domains (personal account, project `hindcast`, auto-renews each July). DNS is the Cloud DNS zone in that project: apex A/AAAA records to GitHub Pages, `www` CNAME to `trabbani.github.io`.
