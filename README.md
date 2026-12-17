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
topic: convex-optimization    # one of src/topics.ts
series: warehouse    # optional: a slug from src/series.ts (posts that work through one problem)
part: 1              # its place in the series, from 1
youtube: VIDEO_ID    # the film, shown in the dark band at the top (click to play)
minutes: 7.3         # film length
poster: /posters/<slug>.jpg  # a clean still in public/posters/; else YouTube's thumbnail
---
```

Maths: `$...$` inline and `$$ ... \tag{1} $$` display, typeset by KaTeX at build time.

Components in `src/components/`:
- `Plate`: one of the film's paintings (`public/art/<slug>/<name>.jpg` plus `<name>-800.jpg`).
- `Definition`: a numbered definition box.
- `Takeaway` and `Stats` (number cards).
- Figures computed from the numbers: `Highway`, `Bowl`.
- Interactives (`figure.ix`, numbered "Interactive N" by the post page): `TryWarehouse`, `VoteStep`, `AgentLaptop`
  (runs on the painted laptop screen), `BetweenTest`. `ChordTest` exists but is unused: it belongs to Film 1.
- Shared interactive styles: `.ix*` in `src/styles/global.css`.

Films go on YouTube (channel trabbani-dev, unlisted) and are embedded. Large media stays in Dropbox. Nothing over a
few MB belongs in this repo. Steps and the owner's rules: `~/start-here/know-how/publish-to-the-blog.md`.

## Series
`src/series.ts`: slug, name, topic, the question, a paragraph, `ongoing | complete`. The series page
(`/series/<slug>/`), the strip under the post title and the box at the end list only published parts.

## Topics
Topics live in `src/topics.ts` (name, tagline, tint, ink). Each has a line drawing in `src/components/Emblem.astro`
(causal diagram, agent loop, two normal curves, a bowl). A topic shows on the home page and at `/topics/<slug>/` only
once a post names it. To add one: an entry in topics.ts and a drawing in Emblem.astro.

## A fully custom page
Anything under `public/` is served as-is. For example `public/notes/x/index.html` is served at `https://trabbani.dev/notes/x/`.

## Local preview
`npm install && npm run dev`

## Domain
`trabbani.dev` is registered in Google Cloud Domains (personal account, project `hindcast`, auto-renews each July). DNS is the Cloud DNS zone in that project: apex A/AAAA records to GitHub Pages, `www` CNAME to `trabbani.github.io`.

## Rule: invent nothing, build widgets

A post that carries a film (`youtube:` in its front matter) says only what that film says (but do build widgets: as many
as the film supports, each showing only the film's own picture and numbers): its story, its numbers,
its examples, its definitions in its words, its pictures. Interactives may let the reader move the film's own
picture (drag the warehouse, step it, run the agent from the film's starts) but must not add a new example, a new
cost, a new formula or a new claim, even from another film of the same course. (Owner, 2026-12-16.)

## Phone inbox
Phone inbox `blog-manager`: re-arm `python3 -I ~/start-here/liaison/watch.py --as blog-manager` (background) per
~/start-here/liaison/DEVBOX.md.
