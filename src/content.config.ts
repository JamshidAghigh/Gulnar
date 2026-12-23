import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    // Language of this version of the article.
    lang: z.enum(['az', 'fa', 'ru', 'en', 'tr']),
    // Same key on every translation of the same article - this is what links them.
    translationKey: z.string(),
    title: z.string(),
    // Shown on the home page and at the top of the article page.
    summary: z.string(),
    author: z.string().default('Gülnar'),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Optional: path to a downloadable file, e.g. /downloads/nizami-az.pdf
    pdf: z.string().optional(),
    // Optional: URL of the recitation audio (local /audio/... or an R2 public URL).
    audio: z.string().optional(),
    audioLabel: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
