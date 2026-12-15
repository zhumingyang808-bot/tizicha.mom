import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'guides',
      'reviews',
      'budget',
      'software',
      'knowledge',
      'stability',
      'ai-streaming',
      'troubleshooting',
      'risk',
    ]),
    categoryName: z.string(),
    slug: z.string().optional(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    directAnswer: z.string(),
    relatedBrand: z.string().optional(),
    relatedTools: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
