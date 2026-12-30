import { defineCollection, z, reference } from 'astro:content';

const tracks = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(200),
    track: z.enum([
      'business',
      'data-architecture',
      'software-deployment',
      'ai-engineering',
      'enterprise-delivery',
    ]),
    order: z.number().int().positive(),
    readingTime: z.number().int().positive(),
    prerequisites: z.array(reference('tracks')).default([]),
    relatedArticles: z.array(reference('tracks')).min(1),
    keywords: z.array(z.string()).min(1),
    lastUpdated: z.coerce.date(),
    draft: z.boolean().default(false),
    locale: z.enum(['en', 'zh']).default('en'),
  }),
});

const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.string(),
    order: z.number().int(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    estimatedMinutes: z.number().int().positive(),
    related: z.array(z.string()).default([]),
    status: z.string().default('draft'),
    draft: z.boolean().default(false),
  }),
});

const trackMeta = defineCollection({
  type: 'data',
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
  type: 'data',
  schema: z.object({
    term: z.string(),
    definition: z.string(),
    relatedArticles: z.array(z.string()).default([]),
    aliases: z.array(z.string()).default([]),
  }),
});

export const collections = { tracks, trackMeta, glossary, lessons };
