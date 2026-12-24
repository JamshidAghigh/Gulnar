import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    lang: z.enum(['az', 'fa', 'ru', 'en', 'tr']),
    translationKey: z.string(),
    title: z.string(),
    summary: z.string(),
    author: z.string().default('Gülnar'),
    date: z.coerce.date(),
    journal: z.string().optional(),
    thumbnail: z.string().optional(),
    tags: z.array(z.string()).default([]),
    pdf: z.string().optional(),
    audio: z.string().optional(),
    audioLabel: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
