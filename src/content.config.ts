import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects.
// Featured projects get a case study page at /work/<file name>/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    featured: z.boolean().default(false),
    order: z.number(),
    kind: z.enum(['Web app', 'Game', 'Data']),
    status: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    tools: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    // The summary box at the top of each case study
    problem: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
    timeline: z.string().optional(),
  }),
});

export const collections = { projects };
