import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: 'src/content/lessons' }),
  schema: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    section: z.string(),
    order: z.number().int().positive(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    estimatedMinutes: z.number().int().positive(),
    related: z.array(z.string()).default([]),
    status: z.enum(['demonstration', 'reviewed']).default('demonstration'),
  }),
});

const tracks = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: 'src/content/tracks' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    track: z.string(),
    order: z.number(),
    readingTime: z.number(),
    locale: z.enum(['en', 'zh']).default('en'),
    prerequisites: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()),
    keywords: z.array(z.string()),
    lastUpdated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const trackMeta = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/trackMeta' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(300),
    whatYouLearn: z.array(z.string()).min(1),
    icon: z.string(),
    color: z.string(),
    order: z.number().int().positive(),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.json', base: 'src/content/glossary' }),
  schema: z.object({
    term: z.string(),
    term_zh: z.string().optional(),
    definition: z.string(),
    definition_zh: z.string().optional(),
    relatedArticles: z.array(z.string()).default([]),
    relatedLessons: z.array(z.string()).default([]),
    aliases: z.array(z.string()).default([]),
  }),
});

export const collections = { tracks, trackMeta, glossary, lessons };
