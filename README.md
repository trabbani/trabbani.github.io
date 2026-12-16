# trabbani.dev

Personal site. Astro 5, built and deployed by GitHub Actions to GitHub Pages on every push to `main`.

## Add a post (one post = one unit)
Create `src/content/posts/<slug>.mdx` (or `.md` for plain text):

```mdx
---
title: Where should the warehouse go?
date: 2026-12-16
dek: One line under the title.
summary: One or two lines for the home page and link previews.
status: wip          # draft (hidden) | wip (shows "work in progress") | done
topic: convex-optimization    # one of src/topics.ts; the topic's card and page appear with its first post
series: Convex optimization   # posts with the same series later become one course site
part: 0              # 0 = pilot, 1.. = film number
youtube: VIDEO_ID    # the film, embedded at the top (click-to-load)
minutes: 7.3         # film length
poster: /posters/<slug>.jpg   # a still from the film in public/posters/; else YouTube's thumbnail
---
import Highway from '../../components/Highway.astro';
...
```

Components in `src/components/`: `Video`, `Stats` (number cards), `Highway` (towns on a line, zones, a walk),
`Bowl` (the exact cost curve), `Takeaway`. Figures are SVG computed from the numbers, never hand-drawn.

Films go on YouTube (channel trabbani-dev, unlisted) and are embedded; large media stays in Dropbox. Nothing over a
few MB belongs in this repo.

## Topics
Topics live in `src/topics.ts` (name, tagline, tint, ink). Each has a line drawing in `src/components/Emblem.astro`
(causal diagram, agent loop, two normal curves, a bowl). A topic shows on the home page and at `/topics/<slug>/` only
once a post names it. To add one: an entry in topics.ts and a drawing in Emblem.astro.

## A fully custom page
Anything under `public/` is served as-is. A hand-designed page at `public/courses/convex/index.html` is served at `https://trabbani.dev/courses/convex/`.

## Local preview
`npm install && npm run dev`

## Domain
`trabbani.dev` is registered in Google Cloud Domains (personal account, project `hindcast`, auto-renews each July). DNS is the Cloud DNS zone in that project: apex A/AAAA records to GitHub Pages, `www` CNAME to `trabbani.github.io`.

## Rule: a film's post contains only what is in that film

A post that carries a film (`youtube:` in its front matter) says only what that film says: its story, its numbers,
its examples, its definitions in its words, its pictures. Interactives may let the reader move the film's own
picture (drag the warehouse, step it, run the agent from the film's starts) but must not add a new example, a new
cost, a new formula or a new claim, even from another film of the same course. (Owner, 2026-12-16.)
