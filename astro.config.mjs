// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// ¿Hay al menos un archivo publicado (sin draft: true) en esta carpeta de contenido?
// Mientras el blog o el calendario estén vacíos, sus páginas llevan noindex y no van al sitemap.
function hayPublicados(dir, patron) {
  if (!fs.existsSync(dir)) return false;
  const archivos = fs
    .readdirSync(dir, { recursive: true })
    .map(String)
    .filter((f) => patron.test(f.replace(/\\/g, '/')));
  return archivos.some((f) => !/^draft:\s*true\s*$/m.test(fs.readFileSync(path.join(dir, f), 'utf8')));
}
const vacias = [
  !hayPublicados('src/content/blog', /^[^/]+\/index\.md$/) && '/blog/',
  !hayPublicados('src/content/eventos', /^[^/]+\.md$/) && '/calendario/',
].filter(Boolean);

export default defineConfig({
  site: 'https://colexploradoresdelsaber.com',
  // Todas las páginas llevan barra final, igual que el canonical y el sitemap:
  // un enlace sin barra provocaría un 301 en nginx.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    // Sin lastmod, priority ni changefreq: Google ignora los dos últimos y desconfía
    // de un lastmod que siempre es la fecha del build.
    sitemap({
      filter: (page) => !page.includes('/404') && !vacias.some((v) => page.endsWith(v)),
    }),
  ],
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  vite: {
    build: { assetsInlineLimit: 2048 },
  },
});
