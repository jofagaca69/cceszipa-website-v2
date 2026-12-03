// Crea un álbum de la galería a partir de una carpeta de fotos.
//
// Uso:
//   pnpm nuevo-album "Día de la familia 2027" "C:/ruta/a/las/fotos"
//   pnpm nuevo-album "Día de la familia 2027" "C:/ruta" foto1.jpg foto2.jpg   (solo esas)
//
// Copia las fotos a src/content/galeria/<slug>/ en WebP de menos de 100 KB (máx. 1600 px),
// las endereza, les quita los metadatos (incluida la ubicación GPS) y escribe index.md con una
// línea "alt" por foto. Después solo falta describir cada foto en ese archivo.
import { aWebp } from './webp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const [title, dir, ...only] = process.argv.slice(2);
if (!title || !dir) {
  console.error('Uso: pnpm nuevo-album "Título del álbum" "carpeta/con/fotos" [foto1.jpg foto2.jpg ...]');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const out = path.resolve('src/content/galeria', slug);
if (fs.existsSync(path.join(out, 'index.md'))) {
  console.error(`Ya existe el álbum ${out}. Bórralo o usa otro título.`);
  process.exit(1);
}
fs.mkdirSync(out, { recursive: true });

const files = (only.length ? only : fs.readdirSync(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
if (!files.length) {
  console.error('No encontré fotos .jpg, .png o .webp en esa carpeta.');
  process.exit(1);
}

const fotos = [];
for (const [i, f] of files.entries()) {
  const name = `${slug}-${String(i + 1).padStart(2, '0')}.webp`;
  fs.writeFileSync(path.join(out, name), (await aWebp(path.join(dir, f))).buf);
  fotos.push(name);
  console.log(`${f} -> ${name}`);
}

const today = new Date().toISOString().slice(0, 10);
const md = `---
title: "${title}"
description: "Escribe aquí una frase corta sobre el álbum (máximo 160 caracteres)."
date: ${today}
cover: ./${fotos[0]}
coverAlt: "Describe la foto de portada"
orden: 0
fotos:
${fotos.map((f) => `  - src: ./${f}\n    alt: "Describe lo que se ve en la foto"`).join('\n')}
---

Texto opcional que aparece arriba de las fotos.
`;
fs.writeFileSync(path.join(out, 'index.md'), md);
console.log(`\nÁlbum creado en ${out}\nAbre index.md y escribe la descripción y el texto alternativo (alt) de cada foto.`);
