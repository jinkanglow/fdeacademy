import { describe, it, expect } from 'vitest';
import { z } from 'zod';

const trackEnum = ['business', 'data-architecture', 'software-deployment', 'ai-engineering', 'enterprise-delivery'] as const;

const articleSchema = z.object({
  title: z.string().max(80),
  description: z.string().max(200),
  track: z.enum(trackEnum),
  order: z.number().int().positive(),
  readingTime: z.number().int().positive(),
  prerequisites: z.array(z.string()).default([]),
  relatedArticles: z.array(z.string()).min(1),
  keywords: z.array(z.string()).min(1),
  lastUpdated: z.coerce.date(),
  draft: z.boolean().default(false),
});

describe('article schema', () => {
  it('accepts valid frontmatter', () => {
    const result = articleSchema.safeParse({
      title: 'Domain Modeling',
      description: 'How FDEs decompose a business into entities and rules',
      track: 'business',
      order: 1,
      readingTime: 10,
      relatedArticles: ['data-architecture/data-modeling'],
      keywords: ['domain model', 'entities'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(true);
  });

  it('rejects missing relatedArticles', () => {
    const result = articleSchema.safeParse({
      title: 'Test',
      description: 'Test',
      track: 'business',
      order: 1,
      readingTime: 5,
      keywords: ['test'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid track name', () => {
    const result = articleSchema.safeParse({
      title: 'Test',
      description: 'Test',
      track: 'invalid-track',
      order: 1,
      readingTime: 5,
      relatedArticles: ['x/y'],
      keywords: ['test'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(false);
  });
});
