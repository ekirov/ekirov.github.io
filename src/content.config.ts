import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const files = (folder: string) => glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

// Tile drawing: a file name from src/art without ".svg".
// Left out, it uses the drawing named after the entry, then default.svg.
const art = z.string().optional();

const reports = defineCollection({
  loader: files('reports'),
  schema: z.object({
    title: z.string(),
    kind: z.string(),
    tileKind: z.string().optional(), // only if the tile label differs from the page label
    summary: z.string(),
    lead: z.string(),
    note: z.string().optional(), // editor's note, in the right margin on wide screens
    season: z.string().optional(), // shown after the title, on the tile and the page
    uploaded: z.coerce.date(), // shown on the tile
    video: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/).optional(), // recorded presentation, played under the lead
    order: z.number().default(100), // lowest first
    art,
  }),
});

const projects = defineCollection({
  loader: files('projects'),
  schema: z.object({
    title: z.string(),
    label: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    link: z.url().optional(), // the tile goes here instead of to a page on this site
    inProgress: z.boolean().default(false), // no link and no page yet
    art,
  }),
});

const posts = defineCollection({
  loader: files('posts'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

export const collections = { reports, projects, posts };
