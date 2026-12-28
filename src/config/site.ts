export interface EquipoItem {
  nombre: string;
  uso: string;
  nota: string;
}

export interface EquipoCategoria {
  categoria: string;
  elementos: readonly EquipoItem[];
}

export interface HeroFoto {
  /** Ruta en `public/` de la fotografía (ideal en vertical 3:4 / 4:5 para el díptico de portada). */
  src: string;
  /** Descripción accesible de la escena. */
  alt: string;
  /** Punto focal CSS (`object-position`), útil para ajustar el encuadre (ej. '50% 60%'). */
  posicion?: string;
}

export const siteConfig = {
  nombre: 'Esto es Jauja',
  lema: 'Archivo documental independiente de fiestas, rituales y patrimonio inmaterial',
  descripcionBreve:
    'Recorremos la España rural por carretera para documentar fiestas tradicionales, ritos populares y memoria viva antes de que caigan en el olvido.',
  descripcion:
    'Esto es Jauja es un archivo documental independiente que recorre la España rural para registrar fiestas tradicionales, rituales populares y patrimonio cultural inmaterial mediante cine documental, fotografía técnica y cuaderno de campo.',
  idioma: 'es-ES',
  /** URL pública de producción (opcional hasta configurar dominio en Cloudflare Pages, ej. 'https://proyectopatrimonio.pages.dev'). */
  url: 'https://proyectopatrimonio.pages.dev',
  /** Imagen OpenGraph por defecto en `public/` cuando una página no define una propia. */
  ogImageDefault: '/media/fiestas/ejemplo-publicada-portada.svg',
  hero: {
    /** Ruta opcional en `public/` para el logotipo unificado (ej. '/media/logo.svg'). Si está vacío se usa el logotipo tipográfico. */
    logoPath: '/media/logo.png',
    /** Ruta opcional en `public/` para el vídeo panorámico en bucle sin sonido (ej. '/media/hero-loop.mp4'). Si está vacío se muestran las fotografías de portada. */
    videoPath: '',
    /** Póster opcional para el vídeo mientras carga (ej. '/media/hero-poster.jpg'). */
    videoPosterPath: '',
    /** Etiqueta superior opcional sobre el logotipo. Vacía para no mostrar texto redundante. */
    eyebrow: '',
    /** Fotografías mostradas juntas en la portada (si está vacío, usa las portadas de las fiestas). */
    fotos: [
      {
        src: '/media/fiestas/sanfermin.webp',
        alt: 'Comparsa de gigantes y cabezudos avanzando por una calle abarrotada durante San Fermín',
        posicion: '50% 55%',
      },
      {
        src: '/media/fiestas/virgen-de-la-antigua.webp',
        alt: 'Ermita de Nuestra Señora de la Antigua iluminada bajo los fuegos artificiales nocturnos',
        posicion: '50% 55%',
      },
      {
        src: '/media/fiestas/jarramplas.webp',
        alt: 'Jarramplas con su máscara cornuda, traje de cintas de colores y tamboril',
        posicion: '50% 25%',
      },
    ] as HeroFoto[],
  },
  redes: {
    youtube: 'https://youtube.com/@quique_w_jones?si=HbnWJUwuS-mdb-vJ',
    instagram: 'https://www.instagram.com/quique.w.jones?fqnt=MWJ3a25jb3d6c3Rxcw%3D%3D&utm_source=qr',
    tiktok: 'https://www.tiktok.com/@quique.w.jones?_r=1&_t=ZG-9Cby2G1uG0H',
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
      /** Objetivo anual de compensación del proyecto (se activará como cierre de temporada). */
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
    /** Equipo de grabación utilizado en el proyecto. */
    equipo: [
      {
        categoria: 'Cámaras y óptica',
        elementos: [
          {
            nombre: 'Sony α6400 + Sony E 18-135 mm f/3.5-5.6 OSS',
            uso: 'Cámara principal para vídeo documental 4K, entrevistas y fotografía de crónica',
            nota: 'Cuerpo APS-C compacto y sellado frente a polvo y humedad, con seguimiento ocular en tiempo real. Zoom 18-135 mm con estabilización óptica permite pasar de planos generales de calle a detalles lejanos sin cambiar de lente.'
          },
          {
            nombre: 'Insta360 X5',
            uso: 'Cámara 360° de acción para inmersión en los ritos con perspectivas dinámicas',
            nota: 'Doble sensor de gran tamaño con modo nocturno PureVideo y estabilización FlowState con bloqueo de horizonte 360°. Permite registrar toda la escena a la vez y reencuadrar en montaje.'
          },
        ],
      },
      {
        categoria: 'Sonido de campo',
        elementos: [
          {
            nombre: 'Hollyland Lark M2',
            uso: 'Sistema inalámbrico ultraligero para entrevistas con vecinos, protagonistas y espectadores',
            nota: 'Transmisores tipo botón de solo 9 g con fijación magnética o de pinza que pasan casi inadvertidos en cámara. Graba audio digital con cancelación de ruido ambiental.'
          },
          {
            nombre: 'Røde VideoMic GO II',
            uso: 'Micrófono direccional sobre cámara para sonido ambiente, música y seguimiento',
            nota: 'Cápsula que aísla la fuente frontal y rechaza el bullicio lateral. No necesita baterías y sirve también como micrófono digital para locuciones en ruta.'
          },
        ],
      },
    ] as EquipoCategoria[],
  },
} as const;
