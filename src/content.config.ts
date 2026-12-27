import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    repo: z.url().optional(),
    // Dónde se puede ver o usar: landing, app web, Google Play…
    links: z.array(z.object({ label: z.string(), href: z.url(), icon: z.enum(['external', 'play']).default('external') })).default([]),
    // Capturas reales del producto; la primera sale en la tarjeta de la home
    shots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
    // 'En producción' solo si cualquiera puede entrar y usarlo hoy (ahora mismo, solo Yuzuy)
    status: z.enum(['En producción', 'En desarrollo', 'Terminado']).default('Terminado'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    year: z.number().optional(),
  }),
});

export const collections = { blog, projects };
