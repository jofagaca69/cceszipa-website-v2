// Genera favicon PNG, apple-touch-icon, logo WebP para schema y la imagen Open Graph (WebP < 100 KB).
// Los íconos siguen en PNG: Safari/iOS exige PNG para apple-touch-icon y el manifest.
// El sello y el isotipo son los archivos oficiales, solo se rasterizan.
import sharp from 'sharp';
import fs from 'node:fs';
const P = (f) => `public/${f}`;

await sharp(P('favicon.svg'), { density: 600 }).resize(32, 32).png().toFile(P('favicon-32.png'));
const iso = await sharp(P('favicon.svg'), { density: 900 }).resize(148, 148).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#FDF9D2' } })
  .composite([{ input: iso, gravity: 'center' }]).png().toFile(P('apple-touch-icon.png'));
for (const s of [192, 512]) {
  const i = await sharp(P('favicon.svg'), { density: 1200 }).resize(Math.round(s * 0.8)).png().toBuffer();
  await sharp({ create: { width: s, height: s, channels: 4, background: '#FDF9D2' } })
    .composite([{ input: i, gravity: 'center' }]).png().toFile(P(`icon-${s}.png`));
}
await sharp(P('sello.svg'), { density: 300 }).resize(512, 512).webp({ quality: 90 }).toFile(P('logo-sello.webp'));

// Open Graph 1200x630: foto del campus + sello con círculo de respaldo color página (p. 9)
// OG_FOTO permite partir de la foto original en alta resolución (la de src/assets ya está reducida).
const foto = await sharp(process.env.OG_FOTO ?? 'src/assets/fotos/campus-colegio-campestre-zipaquira-cerros.webp').resize(1200, 630, { fit: 'cover', position: 'centre' })
  // Suavizado mínimo: el pasto y los cerros tienen tanto detalle que sin él no baja de 100 KB sin artefactos.
  .blur(0.6)
  .toBuffer();
const sello = await sharp(P('sello.svg'), { density: 300 }).resize(220, 220).png().toBuffer();
const respaldo = Buffer.from('<svg width="252" height="252"><circle cx="126" cy="126" r="126" fill="#FDF9D2"/></svg>');
const og = await sharp(foto)
  .composite([
    { input: respaldo, left: 48, top: 630 - 252 - 40 },
    { input: sello, left: 64, top: 630 - 252 - 40 + 16 },
  ])
  .png()
  .toBuffer();
// La calidad más alta que deje la imagen bajo 100 KB
for (let q = 85; q >= 50; q -= 3) {
  const buf = await sharp(og).webp({ quality: q, effort: 6 }).toBuffer();
  if (buf.length <= 97 * 1024 || q <= 52) {
    fs.writeFileSync(P('og-image.webp'), buf);
    break;
  }
}
console.log('íconos y og-image listos');
