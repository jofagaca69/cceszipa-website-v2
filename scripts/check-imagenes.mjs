// Revisa dist/ después del build: toda imagen debe ser WebP y pesar como máximo 100 KB.
// Los íconos del navegador (favicon, apple-touch-icon, icon-192/512) quedan exentos: deben ser PNG.
import fs from 'node:fs';
import path from 'node:path';

const LIMITE = 100 * 1024;
const ICONOS = /^(favicon-32|apple-touch-icon|icon-192|icon-512)\.png$/;
const malas = [];
let total = 0;
(function recorrer(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) recorrer(p);
    else if (/\.(png|jpe?g|webp|avif|gif)$/i.test(e.name)) {
      if (ICONOS.test(e.name)) continue;
      total++;
      const kb = fs.statSync(p).size;
      if (!e.name.endsWith('.webp')) malas.push(`${p}: no es WebP`);
      else if (kb > LIMITE) malas.push(`${p}: ${Math.round(kb / 1024)} KB`);
    }
  }
})('dist');
if (malas.length) {
  console.error(`${malas.length} de ${total} imágenes no cumplen (WebP ≤ 100 KB):\n` + malas.join('\n'));
  process.exit(1);
}
console.log(`${total} imágenes en dist/: todas WebP y de 100 KB o menos.`);
