import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Convierte cadenas vacías o nulas (habituales al guardar desde Pages CMS)
 * en `undefined` para evitar cajas vacías en el renderizado condicional.
 */
const optionalText = z.preprocess(
  (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value ?? undefined),
  z.string().trim().min(1).optional()
);

/**
 * Acepta rutas locales servidas desde `public/` (ej. `/media/fiestas/foto.jpg`)
 * o URLs externas válidas (ej. Cloudinary / Cloudflare R2).
 */
const imagenSrc = z
  .string()
  .trim()
  .min(1, 'La ruta o URL de la imagen es obligatoria')
  .refine(
    (value) => value.startsWith('/') || /^https?:\/\/.+/i.test(value),
    'Debe ser una ruta local empezando por "/" o una URL http(s) válida'
  );

const coordenadasSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
});

const carruselItemSchema = z.object({
  imagen: imagenSrc,
  descripcion: z.string().trim().min(1),
  datos_tecnicos: z.string().trim().min(1),
});

const materialIneditoItemSchema = z.object({
  titulo: z.string().trim().min(1),
  descripcion: z.string().trim().min(1),
  youtube_id: z.string().trim().min(1),
});

const cuadernoCampoSchema = z
  .object({
    aparcamiento: optionalText,
    normas_respeto: optionalText,
    gastronomia: optionalText,
    alojamiento: optionalText,
    tiendas_restaurantes: optionalText,
    apoyo_local: optionalText,
  })
  .optional();

export const fiestaSchema = z.object({
  titulo: z.string().trim().min(1),
  estado: z.enum(['publicada', 'en-montaje', 'proxima']),
  fecha: z.coerce.date(),
  localidad: z.string().trim().min(1),
  coordenadas: coordenadasSchema,
  km_recorridos: z.coerce.number().min(0).default(0),
  categoria_patrimonial: optionalText,
  resumen: z.string().trim().min(1),
  imagen_portada: imagenSrc,
  youtube_id: optionalText,
  carrusel: z.preprocess(
    (value) => (value === null ? undefined : value),
    z.array(carruselItemSchema).optional()
  ),
  material_inedito: z.preprocess(
    (value) => (value === null ? undefined : value),
    z.array(materialIneditoItemSchema).optional()
  ),
  cuaderno_campo: z.preprocess(
    (value) => (value === null ? undefined : value),
    cuadernoCampoSchema
  ),
});

export type FiestaData = z.infer<typeof fiestaSchema>;
export type EstadoFiesta = FiestaData['estado'];

const fiestas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/fiestas' }),
  schema: fiestaSchema,
});

export const collections = { fiestas };
