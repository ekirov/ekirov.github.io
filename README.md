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

## Add to it

Add one Markdown file to `src/content/reports`, `projects` or `posts`. Its tile
and page are created automatically. The fields are defined in `src/content.config.ts`.

Every push to `main` is checked and then deployed by GitHub Actions.
