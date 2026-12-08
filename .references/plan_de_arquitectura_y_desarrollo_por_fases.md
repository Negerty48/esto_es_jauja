# Especificación Técnica y Plan de Desarrollo: Blog Documental de Fiestas

Este documento define la arquitectura, el esquema de datos y las fases de desarrollo para construir un blog documental modular, gratuito de mantener y altamente replicable. Está diseñado para ser ejecutado paso a paso por un agente de código.

---

## 1. Principios de Diseño y Stack Tecnológico

* **Coste 0 € y mínimos servicios:** Arquitectura estática (JAMstack) sin bases de datos tradicionales.
* **Separación estricta de datos y diseño:** Cada fiesta es un único archivo `.mdx` que alimenta automáticamente la portada, el mapa de ruta, el contador de kilómetros y la página de la entrada.
* **Stack:**
  * **Framework:** Astro (última versión estable) con TypeScript estricto.
  * **Estilos:** Tailwind CSS (diseño *mobile-first* y responsivo).
  * **Contenido:** Astro Content Collections + `@astrojs/mdx`.
  * **CMS Visual (Git-based):** Pages CMS (configurado mediante `.pages.yml` en la raíz).
  * **Mapas:** Leaflet + OpenStreetMap (100% gratuito, sin API keys de pago).
  * **Multimedia:** YouTube (vídeos principales y material inédito en modo oculto) + URLs externas de imágenes (Cloudinary / Cloudflare R2) o carpeta local optimizada.
  * **Formularios:** Integración ligera con Tally.so o Web3Forms (para sugerencias de seguidores).
  * **Despliegue:** Cloudflare Pages conectado a GitHub.

---

## 2. Estructura de Carpetas del Proyecto

```text
/
├── .pages.yml                        # Configuración del panel visual (Pages CMS)
├── astro.config.mjs                  # Configuración de Astro (MDX, Tailwind)
├── public/
│   ├── favicon.svg
│   └── media/                        # Vídeos cortos/logo de portada si son locales
└── src/
    ├── content/
    │   ├── config.ts                 # Esquema Zod de validación para 'fiestas'
    │   └── fiestas/                  # 1 archivo .mdx por fiesta (ej. ejemplo-fiesta.mdx)
    ├── components/
    │   ├── common/
    │   │   ├── Header.astro          # Navegación principal
    │   │   ├── Footer.astro          # Enlaces a YouTube, Instagram, TikTok
    │   │   └── EstadoBadge.astro     # Etiqueta visual (Publicada / En Montaje / Próxima)
    │   ├── home/
    │   │   ├── HeroBanner.astro      # Cabecera panorámica (Logo / Vídeo bucle / Mosaico)
    │   │   ├── TimelineEstados.astro # Línea temporal o vista por los 3 estados
    │   │   ├── FiestaCard.astro      # Tarjeta resumen de cada fiesta
    │   │   └── SugerenciasForm.astro # Formulario para propuestas de seguidores
    │   ├── mapa/
    │   │   └── MapaRuta.astro        # Mapa interactivo Leaflet con pines y popups
    │   └── entrada/
    │       ├── VideoCabecera.astro   # Reproductor YouTube 16:9 (sin autoplay)
    │       ├── FichaTecnica.astro    # Localidad, fecha, categoría patrimonial y resumen
    │       ├── CitaDestacada.astro   # Componente MDX para citas literales de vecinos
    │       ├── CarruselTecnico.astro # Galería con pies explicativos y datos técnicos
    │       ├── MaterialInedito.astro # Grid de vídeos ocultos de YouTube
    │       └── CuadernoCampo.astro   # Recuadro final de recomendaciones prácticas
    ├── layouts/
    │   ├── BaseLayout.astro          # Estructura HTML base, SEO, Header y Footer
    │   └── FiestaLayout.astro        # Plantilla maestra que ensambla las 6 secciones
    └── pages/
        ├── index.astro               # Portada / Home
        ├── mapa.astro                # Página del mapa de ruta
        ├── proyecto.astro            # Enfoque, equipo, contador de km e impacto ambiental
        └── fiestas/
            └── [slug].astro          # Generación dinámica de rutas desde Content Collections
```

---

## 3. Esquema de Datos (Single Source of Truth)

Cada archivo en `src/content/fiestas/*.mdx` debe cumplir estrictamente con este esquema en su *frontmatter* (definido con Zod en `src/content/config.ts` y replicado en `.pages.yml`):

```yaml
titulo: string
estado: "publicada" | "en-montaje" | "proxima"
fecha: date
localidad: string
coordenadas:
  lat: number
  lng: number
km_recorridos: number (default: 0)
categoria_patrimonial: string (opcional, ej: "Interés Turístico Nacional", "UNESCO")
resumen: string (una frase potente que resuma la fiesta)
imagen_portada: string (URL o ruta de imagen para tarjetas y popup del mapa)
youtube_id: string (opcional si aún está en montaje o es próxima)

carrusel: # Array opcional de objetos
  - imagen: string
    descripcion: string (qué pasaba en la escena)
    datos_tecnicos: string (cámara, lente, exposición, cómo se hizo)

material_inedito: # Array opcional de objetos
  - titulo: string
    descripcion: string
    youtube_id: string (vídeo oculto de YouTube)

cuaderno_campo: # Objeto con campos todos opcionales
  aparcamiento: string
  normas_respeto: string
  gastronomia: string
  alojamiento: string
  tiendas_restaurantes: string
  apoyo_local: string
```

*El cuerpo (body) del archivo `.mdx` corresponde a la sección **3º Crónica e Impresiones**, permitiendo usar `<CitaDestacada autor="...">...</CitaDestacada>` en medio del texto.*

---

## 4. Plan de Desarrollo por Fases (Instrucciones para el Agente)

### Fase 1: Inicialización, Esquema de Datos y CMS
**Objetivo:** Dejar la base del proyecto lista, tipada y con datos de prueba para los 3 estados.
1. Inicializar proyecto Astro con TypeScript estricto, Tailwind CSS y `@astrojs/mdx`.
2. Crear `src/content/config.ts` implementando el esquema Zod descrito en la sección 3.
3. Crear el archivo `.pages.yml` en la raíz del repositorio mapeando exactamente los mismos campos del esquema para que Pages CMS genere el formulario visual.
4. Crear 3 archivos de ejemplo en `src/content/fiestas/`:
   * Uno con `estado: "publicada"` (con todos los campos rellenos: carrusel, material inédito, cuaderno de campo y crónica con citas).
   * Uno con `estado: "en-montaje"` (con km recorridos y coordenadas, sin vídeo final).
   * Uno con `estado: "proxima"` (solo datos básicos y coordenadas).

### Fase 2: Layout Base y Portada (Home)
**Objetivo:** Construir la estructura visual principal y la navegación por estados.
1. Crear `BaseLayout.astro`, `Header.astro` (enlaces a Inicio, Mapa de Ruta, El Proyecto) y `Footer.astro` (iconos/enlaces a YouTube, Instagram y TikTok).
2. Crear `HeroBanner.astro`:
   * Diseño panorámico alargado de lado a lado en escritorio (`aspect-[21/9]` o similar) que se adapte de forma limpia en móvil (`aspect-video` o `min-h-[50vh]`).
   * Soporte para mostrar el logotipo unificado sobre un vídeo en bucle sin sonido (`autoplay muted loop playsinline`) o un mosaico fotográfico de respaldo.
3. Crear `TimelineEstados.astro` y `FiestaCard.astro`:
   * Leer la colección `fiestas` y agrupar o filtrar visualmente por los 3 estados: **Publicadas**, **En Montaje** y **Próximas paradas**.
   * Solo las fiestas en estado `publicada` deben enlazar a su entrada completa (o mostrar un aviso de "En producción" si se pulsa en las demás).
4. Crear `SugerenciasForm.astro` integrado en la sección de "Próximas paradas" para que los seguidores envíen propuestas de fiestas (preparado para conectar un endpoint gratuito de Web3Forms o embed de Tally).

### Fase 3: Plantilla Maestra de Entradas (Los 6 Módulos)
**Objetivo:** Implementar la página dinámica `src/pages/fiestas/[slug].astro` y `FiestaLayout.astro` ensamblando los 6 componentes en orden estricto.
1. **`VideoCabecera.astro`:** Contenedor panorámico 16:9 con embed de YouTube (`youtube-nocookie.com`). **Regla crítica:** Prohibido usar `autoplay=1` para garantizar que YouTube contabilice las visualizaciones correctamente.
2. **`FichaTecnica.astro`:** Bloque limpio y rápido con localidad, fecha formateada, categoría patrimonial y la frase resumen.
3. **Crónica e Impresiones + `CitaDestacada.astro`:** Renderizar el contenido MDX con tipografía optimizada para lectura larga (`@tailwindcss/typography`). Crear el componente `CitaDestacada.astro` con diseño editorial para resaltar citas literales de vecinos.
4. **`CarruselTecnico.astro`:** Carrusel fotográfico interactivo (JS ligero o librería minimalista como Swiper/Embla) que muestre cada foto junto a su descripción narrativa y un bloque diferenciado para los datos técnicos de cámara/exposición.
5. **`MaterialInedito.astro`:** Sección condicional (solo se renderiza si hay elementos). Muestra una cuadrícula de tarjetas con los clips/entrevistas descartadas incrustadas desde YouTube.
6. **`CuadernoCampo.astro`:** Recuadro final visualmente diferenciado (estilo libreta o guía práctica). **Regla crítica:** Renderizar condicionalmente cada subsección (aparcamiento, normas, gastronomía, etc.) solo si tiene contenido en el `.mdx`.

### Fase 4: Mapa de Ruta Interactivo
**Objetivo:** Visualizar geográficamente el proyecto en `src/pages/mapa.astro` (y opcionalmente incrustable en la Home).
1. Crear `MapaRuta.astro` usando **Leaflet** y capas de **OpenStreetMap** (sin claves de API).
2. Pasar las coordenadas, título, estado, imagen y slug de todas las entradas de la colección `fiestas` al cliente.
3. Diferenciar los marcadores (pines) por color o icono según el estado: `publicada`, `en-montaje`, `proxima`.
4. Al hacer clic en un pin, abrir un *popup* con vista previa (foto, localidad, estado y enlace a la entrada si está publicada).

### Fase 5: Página "Sobre el Proyecto" y Contador de Impacto Ambiental
**Objetivo:** Crear `src/pages/proyecto.astro` con automatización de datos.
1. Maquetar las secciones editoriales: enfoque documental y antropológico, la experiencia de viajar y dormir en el coche, y el listado del equipo de grabación.
2. **Cálculo automático en tiempo de compilación:** Sumar automáticamente el campo `km_recorridos` de todas las entradas de la colección `fiestas`.
3. Mostrar un panel visual con el total de kilómetros acumulados, una estimación automática de emisiones de $CO_2$ (ej. $\text{km} \times 0.12\text{ kg } CO_2$) y el objetivo de compensación anual (reforestación, recogidas de basuraleza).

### Fase 6: Pulido, Rendimiento y Despliegue
**Objetivo:** Preparar el repositorio para producción a coste 0 €.
1. Verificar diseño responsivo en móvil, tablet y escritorio (especialmente el `HeroBanner`, el `CarruselTecnico` y el `MapaRuta`).
2. Añadir metadatos SEO básicos (OpenGraph, título dinámico y descripción por fiesta) en `BaseLayout.astro`.
3. Comprobar que `npm run build` compila sin errores ni advertencias de TypeScript.
4. Documentar brevemente en el `README.md` los pasos para conectar el repositorio a **Cloudflare Pages** y activar **Pages CMS**.

---

## 5. Reglas de Calidad para el Agente de Código

* **Cero dependencias innecesarias:** Priorizar HTML/CSS nativo y JavaScript mínimo en el cliente (arquitectura de islas de Astro).
* **Renderizado condicional:** Ningún componente debe romperse o mostrar cajas vacías si un campo opcional (como `material_inedito` o algún apartado de `cuaderno_campo`) no está relleno en el `.mdx`.
* **Accesibilidad:** Todos los botones del carrusel, enlaces de redes sociales e imágenes deben incluir atributos `alt` y `aria-label` descriptivos.