# colexploradoresdelsaber.com

Sitio web del Colegio Campestre Exploradores del Saber (Zipaquirá). Astro 7 + GSAP, sitio estático servido con nginx en Docker.

## Desarrollo

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # genera dist/
pnpm preview    # sirve dist/
```

Requiere Node 22 o superior y pnpm (el proyecto fija la versión en `packageManager`).

## Páginas

| URL | Archivo |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/conocenos` | `src/pages/conocenos.astro` |
| `/cursos`, `/cursos/preescolar`, `/cursos/primaria` | `src/pages/cursos/` |
| `/servicios` | `src/pages/servicios.astro` |
| `/inscripciones` | `src/pages/inscripciones.astro` |
| `/galeria`, `/galeria/<álbum>` | `src/pages/galeria/` |
| `/blog`, `/blog/<entrada>`, `/rss.xml` | `src/pages/blog/`, `src/pages/rss.xml.ts` |
| `/calendario`, `/documentos`, `/politica-de-datos` | `src/pages/*.astro` |

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Datos del colegio, inicio, admisiones y preguntas frecuentes | `src/data/content.ts` |
| Textos de las páginas internas, menú, cursos, servicios y documentos | `src/data/paginas.ts` |
| Entradas del blog, álbumes y eventos (Markdown) | `src/content/blog/`, `src/content/galeria/`, `src/content/eventos/` |
| Esquema de esos archivos | `src/content.config.ts` |
| Colores, tipografías y escala (manual de marca pp. 13-17) | `src/styles/global.css` |
| Título, descripción, Open Graph y datos estructurados | `src/layouts/Base.astro` |
| Secciones y piezas | `src/components/*.astro` |
| Animaciones (hero, sendero, hitos, brújula) | `src/scripts/animations.ts` |
| Poses de Sabi | `src/assets/sabi/` |
| Sello oficial e isotipo | `public/sello.svg`, `public/favicon.svg` |
| Estrategia SEO y tareas fuera del código | `docs/seo-estrategia.md` |

Para cambiar un texto, edita el archivo de datos y vuelve a construir. Sigue la voz del manual (p. 5): tuteo, el dato primero, un solo signo de exclamación por pieza. Los `TODO` en `src/data/paginas.ts` son datos que el colegio todavía debe confirmar.

## Publicar contenido

Todo el contenido nuevo es un archivo Markdown. Después de crearlo: `pnpm dev` para verlo, y un commit para que Dokploy lo publique.

### Una entrada del blog

```bash
pnpm nuevo-post "Así se vivió el Día de la familia" "C:/ruta/a/la/foto-de-portada.jpg"
```

Crea `src/content/blog/<titulo>/index.md` como borrador. Escribe el texto debajo de la línea `---`, completa `description` y `coverAlt`, y cambia `draft: true` a `draft: false` para publicarla. Los borradores se ven en `pnpm dev` con una etiqueta, pero no salen en el sitio publicado.

Para agregar fotos dentro del texto, guárdalas en la misma carpeta, pásalas a WebP con `pnpm webp src/content/blog/<slug>` y escribe `![Qué se ve en la foto](./nombre.webp)`.

### Un álbum de la galería

```bash
pnpm nuevo-album "Día de la familia 2027" "C:/ruta/a/la/carpeta/de/fotos"
```

Copia y optimiza las fotos (2000 px, sin metadatos ni ubicación GPS) en `src/content/galeria/<titulo>/` y crea `index.md`. Abre ese archivo y escribe la descripción del álbum y el `alt` de cada foto: una frase que diga qué se ve, para quien no puede ver la imagen y para Google. El álbum con `orden` más alto sale primero.

Antes de publicar, confirma que las familias de los niños que aparecen firmaron la autorización de uso de imagen.

### Un evento del calendario

Copia `src/content/eventos/ejemplo-dia-de-la-familia.md` con otro nombre, cambia los datos y pon `draft: false`. Campos: `title`, `start` (AAAA-MM-DD), `end` (opcional), `hora`, `lugar`, `cursos` y `description`. Los eventos pasados se mueven solos a "Eventos pasados" en cada publicación.

### Un documento

Copia el PDF a la ruta que indica la lista `documentos` de `src/data/paginas.ts` (por ejemplo `public/documentos/pei.pdf`). La página `/documentos` solo muestra los que existen. El manual de convivencia conserva la ruta del sitio anterior: `public/Manual_de_convivencia_CCESZIPA.pdf`.

### Sabi en la buseta

Cuando exista `src/assets/sabi/sabi-buseta.webp` (fondo transparente; un `.png` también sirve, pero pásalo por `pnpm webp --max 900`), la sección de ruta escolar de `/servicios` lo muestra en lugar del Sabi de la cabecera. Para generarlo con Gemini se usa como referencia la lámina oficial de poses (pañoleta café), nunca la versión de pañoleta azul.

## Revisión antes de publicar

```bash
pnpm build && pnpm check
```

`pnpm check` recorre `dist/` y avisa de enlaces internos rotos, anclas sin destino, páginas sin un único H1, títulos largos, descripciones faltantes y JSON-LD inválido.

### Fotos de las secciones

`pnpm images` copia las fotos seleccionadas desde la carpeta de OneDrive del colegio, las endereza y las limita a 2400 px. La lista está en `scripts/prepare-images.mjs`. Astro genera las versiones AVIF y WebP en el build.

Solo se publican estudiantes cuyas familias firmaron la autorización de uso de imagen (manual p. 19).

### Íconos y Open Graph

`pnpm icons` regenera `favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`, `logo-sello.webp` y `og-image.webp` a partir del sello y el isotipo oficiales. Para la imagen de compartir conviene partir de la foto original en alta resolución: `OG_FOTO="ruta/a/DSC02164.JPG" pnpm icons`.

### Imágenes

Todas las imágenes del sitio son WebP de menos de 100 KB (los íconos del navegador siguen en PNG porque iOS lo exige). `pnpm webp archivo-o-carpeta` convierte cualquier JPG o PNG: busca la calidad más alta que quepa en 100 KB (mínimo 62) y, si no cabe, reduce el tamaño. `pnpm nuevo-post`, `pnpm nuevo-album` y `pnpm images` ya lo hacen solos. Después de `pnpm build`, `pnpm check:imagenes` avisa si algún archivo de `dist/` se pasa de 100 KB o no es WebP.

### Capturas de revisión

`pnpm shots` (con `pnpm preview` corriendo) toma capturas de todas las páginas del sitemap en 375, 768 y 1440 px usando el Chrome instalado y reporta desbordes horizontales y errores de consola. Para algunas páginas: `PAGES="/,/cursos" pnpm shots`.

## Formulario de visita

El formulario envía a [Web3Forms](https://web3forms.com), que reenvía cada solicitud al correo de rectoría.

1. Entra a web3forms.com, escribe `rectoria@colexploradoresdelsaber.com` y copia la access key que llega a ese correo.
2. Ponla en `PUBLIC_WEB3FORMS_KEY` (archivo `.env` en local, o *build argument* en Dokploy).

Sin la clave, el formulario sigue funcionando: abre WhatsApp con los datos de la familia ya escritos.

## Despliegue en Dokploy

1. Sube el repositorio a GitHub, GitLab o Gitea.
2. En Dokploy: **Create Service → Application**, conecta el repositorio y elige **Build Type: Dockerfile**.
3. En **Environment → Build-time arguments** agrega `PUBLIC_WEB3FORMS_KEY=<tu clave>`.
4. En **Domains** agrega `colexploradoresdelsaber.com` y `www.colexploradoresdelsaber.com`, puerto `80`, HTTPS con Let's Encrypt. Configura `www` para que redirija al dominio sin `www`.
5. **Deploy**.

Si el dominio sigue detrás de Cloudflare, deja el proxy activo y el modo SSL en **Full (strict)**.

### URLs del sitio anterior

`/conocenos`, `/cursos`, `/inscripciones` y `/galeria` siguen existiendo como páginas, así que Google no pierde esos enlaces. `nginx.conf` solo redirige `/feed` a `/rss.xml`.

### Probar la imagen en local

```bash
docker build -t cceszipa-web .
docker run --rm -p 8080:80 cceszipa-web
curl -I http://localhost:8080/
curl -I http://localhost:8080/cursos/   # debe responder 200
```
