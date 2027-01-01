import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    thumbnail: z.string(),
    tags: z.array(z.string()),
    demoUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    featured: z.boolean().optional(),
    featuredOrder: z.number().optional(),
    hidden: z.boolean().optional(),
    order: z.number().optional(),
    firstCoveredAt: z.string().optional(),
    publishedAt: z.string().optional(),
    updatedAt: z.string().optional(),
    status: z.string().optional(),
    role: z.string().optional(),
    readTime: z.string().optional(),
    thumbnailAlt: z.string().optional(),
    clientLinks: z.array(z.object({ label: z.string(), url: z.string(), homeUrl: z.string().optional() })).optional(),
  }),
});

const playbooks = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = {
  projects,
  playbooks,
};
