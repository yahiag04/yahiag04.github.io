import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    role: z.string(),
    githubUrl: z.url(),
    technologies: z.array(z.string()).min(2),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
        }),
      )
      .default([]),
    metricsNote: z.string().optional(),
    order: z.number().int().positive(),
    featured: z.boolean().default(true),
  }),
});

export const collections = { projects };
