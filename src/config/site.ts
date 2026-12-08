export const siteConfig = {
  nombre: 'Proyecto Patrimonio',
  lema: 'Archivo documental de fiestas, rituales y memoria viva',
  descripcion:
    'Blog documental independiente que recorre y registra fiestas tradicionales y patrimonio cultural inmaterial, combinando cine documental, fotografía técnica y cuaderno de campo.',
  idioma: 'es-ES',
  /** URL pública de producción (opcional hasta configurar dominio en Cloudflare Pages, ej. 'https://proyectopatrimonio.pages.dev'). */
  url: 'https://proyectopatrimonio.pages.dev',
  /** Imagen OpenGraph por defecto en `public/` cuando una página no define una propia. */
  ogImageDefault: '/media/fiestas/ejemplo-publicada-portada.svg',
  hero: {
    /** Ruta opcional en `public/` para el logotipo unificado (ej. '/media/logo.svg'). Si está vacío se usa el logotipo tipográfico. */
    logoPath: '',
    /** Ruta opcional en `public/` para el vídeo panorámico en bucle sin sonido (ej. '/media/hero-loop.mp4'). Si está vacío se usa el mosaico fotográfico. */
    videoPath: '',
    /** Póster opcional para el vídeo mientras carga (ej. '/media/hero-poster.jpg'). */
    videoPosterPath: '',
    /** Etiqueta superior discreta sobre el logotipo. */
    eyebrow: 'Documental · Patrimonio Inmaterial',
  },
  redes: {
    youtube: 'https://www.youtube.com/@tu-canal',
    instagram: 'https://www.instagram.com/tu-cuenta',
    tiktok: 'https://www.tiktok.com/@tu-cuenta',
  },
  tally: {
    /**
     * Pega aquí la URL de embed de tu formulario gratuito de Tally.so, por ejemplo:
     * 'https://tally.so/embed/wXXXX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
     * Mientras esté vacía, se mostrará un bloque informativo de respaldo sin errores.
     */
    embedUrl: 'https://tally.so/r/OQzVgg',
    /** Enlace directo opcional al formulario en Tally por si el visitante prefiere abrirlo en pestaña nueva. */
    directUrl: '',
    titulo: '¿Conoces una fiesta que deberíamos documentar?',
    descripcion:
      'Ayúdanos a trazar las próximas paradas de la ruta. Cuéntanos el pueblo, la fecha aproximada y por qué esa tradición merece ser registrada.',
  },
  proyecto: {
    impacto: {
      /** Factor de emisión medio estimado de un turismo moderno (kg de CO₂ por kilómetro). */
      factorCo2KgPorKm: 0.12,
      /** Absorción media anual estimada de un árbol autóctono adulto (kg de CO₂ / año). */
      kgCo2PorArbolAnual: 22,
      /** Objetivo anual de compensación del proyecto (ajustable cada temporada). */
      objetivoAnual: {
        temporada: '2027',
        arbolesObjetivo: 25,
        arbolesPlantados: 0,
        jornadasBasuralezaObjetivo: 6,
        jornadasBasuralezaRealizadas: 0,
        kgBasuralezaObjetivo: 120,
        kgBasuralezaRecogidos: 0,
      },
    },
    equipo: [
      {
        categoria: 'Cámara y ópticas',
        elementos: [
          {
            nombre: 'Cuerpo mirrorless Full Frame (ej. Sony A7 IV)',
            uso: 'Grabación 4K 10-bit y fotografía documental en baja luz',
            nota: 'Doble ranura SD para respaldo simultáneo sobre el terreno.',
          },
          {
            nombre: 'Ópticas fijas luminosas (24mm, 35mm y 85mm f/1.8–f/2.8)',
            uso: 'Plano general de calle, crónica cercana y retratos sin flash',
            nota: 'Permiten trabajar de noche junto a hogueras o procesiones sin alterar la escena.',
          },
          {
            nombre: 'Filtros ND variables y polarizador circular',
            uso: 'Control de exposición en exteriores con luz dura',
            nota: 'Imprescindibles para mantener velocidad de obturación cinematográfica a pleno día.',
          },
        ],
      },
      {
        categoria: 'Sonido de campo',
        elementos: [
          {
            nombre: 'Grabadora portátil de 32 bits flotantes',
            uso: 'Paisajes sonoros, campanas, dulzainas y música tradicional',
            nota: 'Evita saturaciones inesperadas en cohetes, tambores o cencerros.',
          },
          {
            nombre: 'Micrófono direccional (shotgun) + antiviento de pelo',
            uso: 'Ambiente controlado y seguimiento en movimiento',
            nota: 'Montado sobre zapata o pértiga compacta según el entorno.',
          },
          {
            nombre: 'Micrófonos de solapa inalámbricos',
            uso: 'Entrevistas a vecinos, artesanos y miembros de cofradías',
            nota: 'Discretos y rápidos de colocar para conversaciones naturales.',
          },
        ],
      },
      {
        categoria: 'Estabilización y campo',
        elementos: [
          {
            nombre: 'Trípode ligero de carbono con rótula fluida',
            uso: 'Entrevistas reposadas y planos fijos de observación',
            nota: 'Compacto para desplazarse a pie por calles estrechas y caminos rurales.',
          },
          {
            nombre: 'Estabilizador / rig ligero de mano',
            uso: 'Seguimiento ágil dentro de pasacalles y danzas',
            nota: 'Priorizando discreción para no interponerse en el ritual.',
          },
          {
            nombre: 'Baterías externas, SSD NVMe y cuaderno físico',
            uso: 'Autonomía eléctrica en coche y doble copia diaria de material',
            nota: 'Notas de campo manuscritas con nombres, horarios y datos de contexto.',
          },
        ],
      },
    ],
  },
} as const;
