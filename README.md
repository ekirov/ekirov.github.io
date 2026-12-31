# ekirov.github.io

Emil Kirov's portfolio: soccer analysis, coding projects and blog.
Built with [Astro](https://astro.build) and published at https://ekirov.github.io.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local site
npm test         # type-check, build and check links
```

Every push to `main` is checked and then deployed by GitHub Actions.

## Add to it

Each page is one Markdown file, and its file name is the URL. The site creates the
page and its tile. Fields are defined in `src/content.config.ts`, and a wrong field
fails the build.

### Report

`src/content/reports/<name>.md` becomes `/soccer/<name>/`.

```md
---
title: "Tile and Page Title"
kind: "Opponent Analysis"
summary: "One line for the tile."
lead: "The main conclusion, shown large at the top."
order: 5
uploaded: 2026-12-28
season: "2024/25"       # optional
note: "Editor's note."  # optional
video: "https://www.youtube.com/watch?v=..."  # optional
---

## Each Heading Starts a Section

*Optional small label*

The text.

> ![What the chart shows](../../assets/reports/<name>/chart.png)
```

- A `>` block is a visual. After the text it sits beside it. Straight after the
  heading it goes on top at full width.
- A `>` block with only `<small>Source: ...</small>` after the visuals is the source
  note: small print, in the right margin on wide screens. `<small class="below">`
  keeps it under the visuals.
- `###` subheadings become columns.
- An image named `-dark` or `-light` shows only in that theme. `-wide` shows on
  desktop and `-narrow` on smaller screens.
- `src/assets/social/<name>.jpg` (1200x630) is the picture shown when the link is
  shared. Without one, the main photo is used.

### Project

`src/content/projects/<name>.md` with `title`, `label`, `summary` and `order`. Add
`link` to send the tile to another site, or `inProgress: true` for a tile without a
link. With neither, the text becomes `/coding/<name>/`.

### Blog post

`src/content/posts/<name>.md` with `title`, `date` and `summary` becomes
`/blog/<name>/`.

### Tile picture

`src/assets/tiles/<name>.png` (672×336, transparent) or a drawing in
`src/art/<name>.svg` (480×180). Without either, the tile shows a plain pitch.
