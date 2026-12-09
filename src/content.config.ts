import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog: cada artículo es un archivo .md o .mdx en src/content/blog/.
 * El nombre del archivo es la URL: guia-invertir.md → /blog/guia-invertir/
 */
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      /** Título del artículo (H1). Con la búsqueda principal, ≈ 60 caracteres. */
      title: z.string().max(90),
      /** Título SEO opcional si quieres uno distinto al H1. */
      seoTitle: z.string().max(70).optional(),
      /** Meta descripción, 120–160 caracteres. */
      description: z.string().min(50).max(170),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      /** Imagen de portada en src/assets/blog/ (se optimiza sola). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Búsqueda principal a la que apunta (solo para control interno). */
      keyword: z.string().optional(),
      category: z.string().default('General'),
      tags: z.array(z.string()).default([]),
      author: z.string().optional(),
      /** draft: true → no se publica. */
      draft: z.boolean().default(false),
      /** Preguntas frecuentes del artículo (se pintan al final y generan Schema FAQ). */
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    }),
});

export const collections = { blog };
