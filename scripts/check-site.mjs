// Revisión del sitio construido: node scripts/check-site.mjs
// Enlaces internos rotos, un solo H1, largo de title y description, canonical y JSON-LD válido.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const pages = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) pages.push(p);
  }
})(DIST);

const exists = (url) => {
  const clean = decodeURI(url.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const p = path.join(DIST, clean);
  return fs.existsSync(p) && fs.statSync(p).isFile() ? true : fs.existsSync(path.join(p, 'index.html')) || fs.existsSync(p + '.html');
};

let problems = 0;
const warn = (page, msg) => {
  problems++;
  console.log(`  ✗ ${path.relative(DIST, page)}: ${msg}`);
};

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const rel = path.relative(DIST, page);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn(page, `${h1} H1`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '';
  if (title.length > 65) warn(page, `title de ${title.length} caracteres: ${title}`);
  const desc = html.match(/name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!desc || desc.length > 160) warn(page, `description de ${desc.length} caracteres`);
  if (!rel.startsWith('404') && !html.includes('rel="canonical"')) warn(page, 'sin canonical');
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      warn(page, 'JSON-LD inválido: ' + e.message);
    }
  }
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    if (!exists(url)) warn(page, `enlace roto ${url}`);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${m[1]}"`)) warn(page, `ancla sin destino #${m[1]}`);
  }
  const types = [...html.matchAll(/"@type":("[^"]+"|\[[^\]]+\])/g)].map((m) => m[1].replace(/"/g, ''));
  console.log(`✓ ${rel.padEnd(52)} ${title.length}c  ${[...new Set(types)].filter((t) => !['ListItem', 'PostalAddress', 'ContactPoint', 'City', 'AdministrativeArea', 'EducationalOccupationalCredential', 'Answer', 'Place', 'ImageObject', 'CourseInstance'].includes(t)).join(', ')}`);
}
console.log(`\n${pages.length} páginas, ${problems} problemas`);
process.exit(problems ? 1 : 0);
