import { z } from 'astro/zod';

export const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(20),
  status: z
    .enum(['experimental', 'in-development', 'preview', 'stable', 'maintenance', 'archived'])
    .nullable(),
  language: z.string().min(1),
  repository: z
    .string()
    .regex(/^https:\/\/github\.com\/k18labs\/[a-z0-9._-]+\/?$/i)
    .optional(),
  docs: z
    .string()
    .regex(/^\/docs\/[a-z0-9-]+\/$/)
    .optional(),
  license: z.string().min(1).optional(),
  capabilities: z.array(z.string().min(1)).default([]),
  plannedFeatures: z.array(z.string().min(1)).default([]),
});
