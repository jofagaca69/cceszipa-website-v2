// Convierte imágenes a WebP de máximo 100 KB sin perder más calidad de la necesaria.
//
// Uso:
//   pnpm webp ruta/foto.jpg otra/carpeta        (convierte y borra el original)
//   pnpm webp --max 900 src/assets/sabi          (lado mayor máximo en px; por defecto 1600)
//   pnpm webp --keep foto.jpg                    (no borra el original)
//
// Busca la calidad más alta (de 85 hacia abajo, mínimo 62) que deje el archivo
// bajo el límite; si ni así cabe, reduce las dimensiones un 10 % y vuelve a probar.
// También endereza según EXIF y quita los metadatos (incluida la ubicación GPS).
// Las imágenes con transparencia (Sabi) la conservan.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

export const LIMITE = 100 * 1024;
const OBJETIVO = LIMITE - 3 * 1024; // margen para que nunca roce los 100 KB

export async function aWebp(entrada, { max = 1600, limite = OBJETIVO } = {}) {
  const input = fs.readFileSync(entrada);
  const meta = await sharp(input).rotate().metadata();
  const alpha = meta.hasAlpha;
  let lado = Math.min(max, Math.max(meta.width ?? max, meta.height ?? max));
  for (;;) {
    for (let q = 85; q >= 62; q -= 3) {
      const buf = await sharp(input)
        .rotate()
        .resize({ width: lado, height: lado, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: q, effort: 6, smartSubsample: true, ...(alpha ? { alphaQuality: 90 } : {}) })
        .toBuffer();
      if (buf.length <= limite) return { buf, q, lado };
    }
    lado = Math.round(lado * 0.9);
  }
}

async function main() {
  const args = process.argv.slice(2);
  let max = 1600;
  let keep = false;
  const rutas = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--max') max = Number(args[++i]);
    else if (args[i] === '--keep') keep = true;
    else rutas.push(args[i]);
  }
  if (!rutas.length) {
    console.error('Uso: pnpm webp [--max 1600] [--keep] archivo-o-carpeta ...');
    process.exit(1);
  }
  const archivos = rutas.flatMap((r) =>
    fs.statSync(r).isDirectory()
      ? fs.readdirSync(r).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => path.join(r, f))
      : [r],
  );
  for (const f of archivos) {
    const antes = fs.statSync(f).size;
    const { buf, q, lado } = await aWebp(f, { max });
    const salida = f.replace(/\.(jpe?g|png|webp)$/i, '.webp');
    fs.writeFileSync(salida, buf);
    if (!keep && salida !== f) fs.unlinkSync(f);
    console.log(`${path.basename(f)} ${Math.round(antes / 1024)} KB -> ${path.basename(salida)} ${Math.round(buf.length / 1024)} KB (q${q}, ${lado}px)`);
  }
}

// Solo corre como comando (pnpm webp); los otros scripts importan aWebp().
if (path.basename(process.argv[1] ?? '') === 'webp.mjs') {
  await main();
}
