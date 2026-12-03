import { getCollection } from 'astro:content';

// En desarrollo se ven los borradores (con etiqueta); en producción no se publican.
const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getPosts() {
  return (await getCollection('blog', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getAlbums() {
  return (await getCollection('galeria')).sort(
    (a, b) => b.data.orden - a.data.orden || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export async function getEventos() {
  return (await getCollection('eventos', visible)).sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
}

// Imagen opcional de Sabi: se usa si el archivo existe (por ejemplo, la de la buseta generada con Gemini).
const sabis = import.meta.glob<{ default: ImageMetadata }>('../assets/sabi/*.{webp,png,jpg}', { eager: true });
export function sabiOpcional(nombre: string) {
  const ruta = `../assets/sabi/${nombre}`;
  return (sabis[`${ruta}.webp`] ?? sabis[`${ruta}.png`] ?? sabis[`${ruta}.jpg`])?.default;
}
