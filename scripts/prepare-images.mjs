// Copia las fotos seleccionadas desde OneDrive a src/assets/fotos,
// las endereza según EXIF, les quita los metadatos y las guarda en WebP de menos de 100 KB
// (máx. 1600 px). Astro genera después las versiones WebP responsivas en el build.
//
// Uso: pnpm images   (o FOTOS_DIR="ruta" pnpm images)
import sharp from 'sharp';
import { aWebp } from './webp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const FOTOS_DIR =
  process.env.FOTOS_DIR ??
  'C:/Users/jofa7/OneDrive - Universidad de San Buenaventura - Bogota/Documentos Colegio Campestre Exploradores del Saber/Fotos';
const LOGOS_DIR = path.join(
  path.dirname(FOTOS_DIR),
  'Documentaciones/Colegio Campestre Exploradores Del Saber/CCAMPESTRE',
);
const OUT = path.resolve('src/assets/fotos');
const FESTIVAL = 'Festival del dulce y la galleta 2025';

// origen -> nombre final (descriptivo, en español, para SEO de imágenes)
const SELECCION = {
  'DSC02164.JPG': 'campus-colegio-campestre-zipaquira-cerros.webp',
  'DSC02166.JPG': 'parque-infantil-colegio-campestre-zipaquira.webp',
  'DSC02165.JPG': 'rodadero-y-corredor-salones.webp',
  'DSC02157.JPG': 'jardin-escolar-materas-de-llantas.webp',
  'DSC02160.JPG': 'cancha-de-futbol-campus.webp',
  'DSC02156.JPG': 'casa-del-campus-con-jardin.webp',
  'DSC02162.JPG': 'conejo-en-el-campus.webp',
  'DSC02150.JPG': 'rosa-amarilla-jardin-escolar.webp',
  'DSC02168.JPG': 'corredor-salones-preescolar.webp',
  'DSC00748.JPG': 'curso-de-primaria-con-su-profesora.webp',
  [`${FESTIVAL}/12-DSC00434.jpg`]: 'festival-dulce-galleta-nina-presentando.webp',
  [`${FESTIVAL}/4-DSC00549.jpg`]: 'festival-dulce-galleta-nino-sombrero-explorador.webp',
  [`${FESTIVAL}/7-DSC00476.jpg`]: 'festival-dulce-galleta-nino-sombrero-verde.webp',
  [`${FESTIVAL}/Subida 1/18-DSC00400.jpg`]: 'festival-dulce-galleta-nina-sonriendo.webp',
  [`${FESTIVAL}/Subida 2/14-DSC00418.jpg`]: 'festival-dulce-galleta-baile.webp',
  [`${FESTIVAL}/Subida 2/23-DSC00383.jpg`]: 'festival-dulce-galleta-jurado-docentes.webp',
};

fs.mkdirSync(OUT, { recursive: true });

for (const [src, dest] of Object.entries(SELECCION)) {
  const from = path.join(FOTOS_DIR, src);
  if (!fs.existsSync(from)) {
    console.warn(`No existe: ${from}`);
    continue;
  }
  const { buf, q, lado } = await aWebp(from);
  fs.writeFileSync(path.join(OUT, dest), buf);
  console.log(`${dest}  ${lado}px  q${q}  ${Math.round(buf.length / 1024)} KB`);
}

// Sello oficial: se copia sin modificar su arte.
const sello = path.join(LOGOS_DIR, 'CCAMPESTRE.svg');
if (fs.existsSync(sello)) {
  fs.mkdirSync('src/assets/logos', { recursive: true });
  fs.copyFileSync(sello, 'src/assets/logos/sello.svg');
  console.log('sello.svg copiado');
}
