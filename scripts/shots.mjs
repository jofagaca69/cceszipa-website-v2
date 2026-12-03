// Capturas en varios anchos: node scripts/shots.mjs [url-base] [carpeta]
// PAGES="/,/cursos" elige las páginas (por defecto, todas las del sitemap de dist/).
import { chromium } from 'playwright-core';
const url = process.argv[2] ?? 'http://127.0.0.1:4321/';
const out = process.argv[3] ?? '.shots';
import fs from 'node:fs';
const base = url.replace(/\/$/, '');
const pages = process.env.PAGES
  ? process.env.PAGES.split(',')
  : [...fs.readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const sizes = (process.env.SIZES ?? '375x812,768x1024,1440x900').split(',').map((s) => s.split('x').map(Number));
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const ruta of pages) {
const slug = ruta.replace(/\//g, '_').replace(/^_|_$/g, '') || 'inicio';
for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base + ruta, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2800);
  await page.screenshot({ path: `${out}/${slug}-top-${w}.png` });
  // recorrer la página para disparar ScrollTrigger y lazy-load
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += h * 0.8) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${slug}-full-${w}.png`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${ruta} ${w}x${h}: alto ${total}px, desborde horizontal ${overflow}px, errores: ${errors.length ? errors.join(' | ') : 'ninguno'}`);
  await page.close();
}
}
await browser.close();
