// Crea una entrada del blog lista para escribir.
//
// Uso:
//   pnpm nuevo-post "Así se vivió el Día de la familia"
//   pnpm nuevo-post "Así se vivió el Día de la familia" "C:/ruta/foto-portada.jpg"
//
// Crea src/content/blog/<slug>/index.md en borrador (draft: true).
// Cuando el texto esté listo, cambia draft a false y publica.
import sharp from 'sharp';
import { aWebp } from './webp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const [title, coverSrc] = process.argv.slice(2);
if (!title) {
  console.error('Uso: pnpm nuevo-post "Título de la entrada" ["ruta/a/la/foto-de-portada.jpg"]');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const out = path.resolve('src/content/blog', slug);
if (fs.existsSync(out)) {
  console.error(`Ya existe ${out}.`);
  process.exit(1);
}
fs.mkdirSync(out, { recursive: true });

const cover = 'portada.webp';
if (coverSrc) {
  // WebP de menos de 100 KB, sin metadatos
  fs.writeFileSync(path.join(out, cover), (await aWebp(coverSrc)).buf);
} else {
  // Portada provisional del color página; reemplázala por una foto real con el mismo nombre.
  await sharp({ create: { width: 1600, height: 1000, channels: 3, background: '#FEDA9C' } })
    .webp()
    .toFile(path.join(out, cover));
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(out, 'index.md'),
  `---
title: "${title}"
description: "Resumen de una o dos frases. Aparece en Google y al compartir (máximo 160 caracteres)."
date: ${today}
cover: ./${cover}
coverAlt: "Describe lo que se ve en la foto de portada"
tags: []
draft: true
---

Empieza con el dato: qué pasó, cuándo y quiénes participaron.

## Un subtítulo

Párrafos cortos. Para poner una foto, guárdala en esta misma carpeta y escribe:

![Descripción de la foto](./nombre-de-la-foto.webp)
`,
);
console.log(`Entrada creada en ${out}\nEscribe el texto en index.md y cambia "draft: true" a "draft: false" para publicarla.`);
