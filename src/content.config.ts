import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { projectSchema } from './lib/project-schema.mjs';

const advisoryDirectory = fileURLToPath(new URL('./content/advisories/', import.meta.url));
const advisoryLoader = existsSync(advisoryDirectory)
  ? glob({ pattern: '**/*.md', base: advisoryDirectory })
  : async () => [];

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: projectSchema,
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(10),
    project: z.string().regex(/^[a-z0-9-]+$/),
    order: z.number().int().nonnegative(),
    track: z.enum(['stable', 'development']),
  }),
});

const advisories = defineCollection({
  loader: advisoryLoader,
  schema: z.object({
    id: z.string().regex(/^K18-SA-\d{4}-\d{3}$/),
    title: z.string().min(1),
    project: z.string().regex(/^[a-z0-9-]+$/),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    severity: z.enum(['critical', 'high', 'medium', 'low', 'informational']),
    cvss: z.number().min(0).max(10).nullable(),
    cve: z.string().nullable(),
    ghsa: z.string().nullable(),
    cwe: z.array(z.string()),
    affected_versions: z.array(z.string()),
    fixed_versions: z.array(z.string()),
    references: z.array(z.string().regex(/^https?:\/\/\S+$/i)),
    credits: z.array(z.string()),
  }),
});

export const collections = { projects, docs, advisories };
