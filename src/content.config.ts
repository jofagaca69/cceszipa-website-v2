// Colecciones de contenido en Markdown. Para publicar, ver README ("Publicar contenido").
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entradas del blog: src/content/blog/<slug>/index.md (imágenes en la misma carpeta)
const blog = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/blog', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      description: z.string().max(160),
      date: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

// Álbumes de la galería: src/content/galeria/<album>/index.md + fotos en la misma carpeta
const galeria = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/galeria', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      date: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      orden: z.number().default(0),
      fotos: z.array(z.object({ src: image(), alt: z.string() })).min(1),
    }),
});

// Eventos del calendario: src/content/eventos/<nombre>.md
const eventos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/eventos' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    hora: z.string().optional(),
    lugar: z.string().default('Sede del colegio, Km 5 vía Zipaquirá - Nemocón'),
    cursos: z.string().optional(),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, galeria, eventos };
