import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Status vocabulary shared by research and projects. Each entry must say plainly
 * what kind of thing it is, so readers can tell finished work from work in progress.
 */
export const STATUSES = ['ongoing', 'released', 'completed', 'published', 'prototype', 'archived'] as const;

const link = z.object({ label: z.string(), url: z.url() });
const figure = z.object({ value: z.string(), label: z.string() });

// Files whose names start with "_" (such as _template.md) are never built.
const pattern = '**/[^_]*.md';

const work = ({ image }: { image: () => z.ZodType }) =>
  z.object({
    title: z.string(),
    /** One sentence, shown in lists and as the page's meta description. */
    summary: z.string(),
    status: z.enum(STATUSES),
    /** Optional qualifier shown beside the status, e.g. publication details. */
    statusNote: z.string().optional(),
    /** Short line shown in lists: a selection, competition entry or publication. */
    recognition: z.string().optional(),
    /** One line of data and methods shown under the entry in lists. */
    methodsLine: z.string().optional(),
    /** Show the key figures in lists as well as on the entry page. */
    figuresInList: z.boolean().default(true),
    period: z.string().optional(),
    /** Used for ordering only. */
    date: z.coerce.date(),
    role: z.string().optional(),
    context: z.string().optional(),
    data: z.string().optional(),
    methods: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    figures: z.array(figure).default([]),
    links: z.array(link).default([]),
    image: image().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    /** A drawn figure from src/components/WorkFigure.astro, used in place of an image. */
    figure: z.enum(['staircases', 'banks', 'admission']).optional(),
    /** How AI tools were used. Shown on the page whenever present. */
    aiDisclosure: z.string().optional(),
    featured: z.boolean().default(false),
    /** Lower numbers come first on the homepage and index pages. */
    order: z.number().default(100),
    /** Drafts appear only in `npm run dev`, never in the production build. */
    draft: z.boolean().default(false),
  });

const research = defineCollection({
  loader: glob({ pattern, base: './src/content/research' }),
  schema: work,
});

const projects = defineCollection({
  loader: glob({ pattern, base: './src/content/projects' }),
  schema: work,
});

const notes = defineCollection({
  loader: glob({ pattern, base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { research, projects, notes };
