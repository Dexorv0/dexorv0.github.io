import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

/** Projects: one Markdown file per project in src/content/projects/ */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kicker: z.string(), // small red label above the headline, e.g. "Rocketry"
      dek: z.string(), // one-sentence subtitle under the headline
      summary: z.string(), // teaser text on cards
      status: z.enum(['In progress', 'Complete', 'Ongoing']),
      period: z.string(), // shown as-is, e.g. "Oct 2025 – Present"
      sortDate: z.coerce.date(), // newest first
      role: z.string(),
      builtFor: z.string(),
      team: z.string().optional(),
      disciplines: z.array(z.string()).default([]), // Electrical, Mechanical, Software, Business
      tools: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      links: z.array(link).default([]),
      // optional: show a live, running copy of a website inside the article
      livePreview: z.object({ url: z.string(), caption: z.string() }).optional(),
    }),
});

/** Jobs and clubs: one Markdown file each in src/content/experience/ */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    organization: z.string(),
    role: z.string(),
    dateline: z.string(), // e.g. "ABIDJAN, Côte d'Ivoire"
    period: z.string(),
    sortDate: z.coerce.date(),
    kind: z.enum(['Employment', 'Engineering team', 'Club leadership', 'Part-time']),
    summary: z.string(),
    skills: z.array(z.string()).default([]),
    project: z.string().optional(), // id of a related project article
  }),
});

/** Schools: one Markdown file each in src/content/education/ */
const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    school: z.string(),
    credential: z.string(),
    dateline: z.string(),
    period: z.string(),
    sortDate: z.coerce.date(),
    summary: z.string(),
    coursework: z.array(z.string()).default([]),
    honors: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, experience, education };
