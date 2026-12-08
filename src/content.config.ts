import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    companyUrl: z.string().url().optional(),
    employmentType: z.string(),
    dateRange: z.string(),
    location: z.string(),
    highlights: z.array(z.string()),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
    technologies: z.array(z.string()),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    featured: z.boolean().default(false),
    technologies: z.array(z.string()),
    liveUrl: z.string().url().optional(),
    liveLabel: z.string().optional(),
    githubUrl: z.string().url().optional(),
    order: z.number(),
  }),
});

export const collections = {
  experience,
  projects,
};
