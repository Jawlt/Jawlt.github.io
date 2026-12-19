import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = {
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
};

const labs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/labs' }),
  schema: z.object({
    ...base,
    platform: z.enum(['portswigger', 'htb', 'homelab']),
    topic: z.string(),
    difficulty: z.enum(['apprentice', 'practitioner', 'expert', 'easy', 'medium', 'hard']),
    status: z.enum(['solved', 'in-progress', 'todo']),
    time_spent_min: z.number().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    ...base,
    summary: z.string(),
    status: z.enum(['done', 'in-progress', 'planned']),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    repo: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({ ...base, description: z.string() }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    ...base,
    category: z.enum(['cheat-sheet', 'weekly-review', 'study']),
    summary: z.string().optional(),
  }),
});

export const collections = { labs, projects, blog, notes };
