// The shape every project file in src/content/projects/ must follow.
// The build stops with a clear error if a file is missing a required field.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Shorter title for cards and the work list. Defaults to title. */
    shortTitle: z.string().optional(),
    category: z.enum(['Machine learning', 'Data engineering', 'AI & data tools', 'AI & LLM evaluation', 'Data science']),
    /** planned: hidden everywhere. in-progress: listed, marked "In progress". complete: listed. */
    status: z.enum(['planned', 'in-progress', 'complete']),
    /** Position on the work page (1 = first). */
    order: z.number(),
    /** Show as a card in "Case studies" on the home page. */
    featured: z.boolean().default(false),
    /** Marks the flagship project on the work page. */
    flagship: z.boolean().default(false),
    /** One or two sentences for the work page. */
    summary: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).default([]),
    /** Home page card. Required when featured is true. */
    card: z.object({
      preview: z.enum(['spark', 'pipeline', 'qp']),
      challenge: z.string(),
      solution: z.string(),
      approach: z.string(),
      validation: z.string(),
      outcome: z.string(),
      stack: z.string().optional(),
    }).optional(),
    /** Set to true when the file's body is a full case study (published at /work/<file name>/). */
    caseStudy: z.boolean().default(false),
    /** Case study header. Required when caseStudy is true. */
    intro: z.string().optional(),
    facts: z.object({ role: z.string(), data: z.string(), status: z.string() }).optional(),
    glance: z.object({ decision: z.string(), headline: z.string(), limitation: z.string() }).optional(),
    /** Numbers other parts of the site read, such as the home page evaluation panel. */
    metrics: z.record(z.string(), z.union([z.number(), z.string()])).optional(),
  }).superRefine((p, ctx) => {
    if (p.featured && !p.card) ctx.addIssue({ code: 'custom', message: 'featured projects need a "card" section' });
    if (p.caseStudy && (!p.intro || !p.facts || !p.glance)) ctx.addIssue({ code: 'custom', message: 'case studies need "intro", "facts" and "glance"' });
  }),
});

export const collections = { projects };
