/**
 * CONFIGURACIÓN DEL SITIO — el único archivo que hay que tocar al empezar una web nueva.
 * Todo el SEO (títulos, meta, Open Graph, Schema.org, sitemap, robots, RSS) sale de aquí.
 */
export const site = {
  /** Dominio final con https y SIN barra final. Mientras no haya dominio, el de Cloudflare Pages. */
  url: 'https://NOMBRE.pages.dev',
  /** Nombre de la marca o persona. */
  name: 'Marca Ejemplo',
  /** Sufijo de los títulos: «Título de la página · Marca Ejemplo». */
  titleSeparator: ' · ',
  /** Título de la home (≈ 50–60 caracteres, con la búsqueda principal delante). */
  defaultTitle: 'Marca Ejemplo · Frase con la búsqueda principal',
  /** Descripción por defecto (≈ 140–160 caracteres, que invite al clic). */
  description:
    'Descripción por defecto de la web: qué ofreces, a quién y por qué elegirte. Entre 140 y 160 caracteres para que Google no la corte.',
  lang: 'es',
  locale: 'es_ES',
  /** Imagen para compartir (1200×630, en /public). */
  ogImage: '/og-default.jpg',
  ogImageAlt: 'Marca Ejemplo',
  themeColor: '#0d0d0c',
  twitter: '' as string, // '@usuario' o vacío
  /** Perfiles oficiales: alimentan el Schema (sameAs) y el pie. */
  social: {
    instagram: '',
    linkedin: '',
    youtube: '',
    x: '',
  },
  /** Contacto visible (también va al Schema). */
  contact: {
    email: 'hola@ejemplo.com',
    phone: '', // formato internacional: +34600000000
    whatsapp: '', // solo dígitos: 34600000000
  },
  /**
   * Schema.org de la entidad principal.
   * type: 'Person' | 'Organization' | 'LocalBusiness' | 'RealEstateAgent' | 'ProfessionalService' | …
   * Si es una marca personal: entity 'Person' + business con el negocio.
   */
  schema: {
    type: 'Organization' as string,
    /** Datos del negocio (para LocalBusiness/RealEstateAgent/ProfessionalService). Deja vacío lo que no aplique. */
    address: {
      streetAddress: '',
      addressLocality: '',
      addressRegion: '',
      postalCode: '',
      addressCountry: '', // 'ES', 'AE'…
    },
    areaServed: [] as string[],
    priceRange: '',
    founder: '', // nombre de la persona si type es una organización
    jobTitle: '', // si type es 'Person'
    logo: '/favicon-512.png',
  },
  /** Blog */
  blog: {
    title: 'Blog',
    description: 'Artículos y guías prácticas.',
    postsPerPage: 12,
  },
  /**
   * LEGAL (RGPD + LSSI-CE). Alimenta /aviso-legal/, /privacidad/ y /cookies/.
   * Textos orientativos: que los revise un profesional antes de publicar.
   */
  legal: {
    holder: '[Nombre y apellidos o razón social]',
    nif: '[NIF/CIF]',
    address: '[Dirección completa]',
    email: 'privacidad@ejemplo.com',
    /** Solo sociedades: «Inscrita en el Registro Mercantil de …, tomo …, folio …, hoja …». */
    registry: '',
    /** Delegado de Protección de Datos, si lo hay. */
    dpo: '',
    /** Proveedores que tratan datos (encargados del tratamiento). */
    processors: [
      'Cloudflare, Inc. (alojamiento web y envío del formulario, EE. UU.)',
      'Google Ireland Ltd. (hoja de contactos y correo)',
    ] as string[],
    /** Plazo de conservación de los datos del formulario. */
    retention: 'el tiempo necesario para atender tu consulta y, como máximo, 2 años desde el último contacto',
    updated: '2026-12-09',
  },
  /**
   * ANALÍTICA. 'plausible' o 'umami' → sin cookies, sin banner.
   * 'ga4' → activa automáticamente el banner de cookies (Consent Mode v2: no mide hasta que aceptan).
   */
  analytics: {
    provider: 'none' as 'none' | 'plausible' | 'umami' | 'ga4',
    plausible: { domain: '', src: 'https://plausible.io/js/script.tagged-events.outbound-links.js' },
    umami: { websiteId: '', src: 'https://cloud.umami.is/script.js' },
    ga4: { id: '' }, // G-XXXXXXX
  },
  /** Detalles de interacción (todo respeta «reducir movimiento»). */
  features: {
    /** Transiciones suaves entre páginas (View Transitions nativas, sin JS). */
    pageTransitions: true,
    /** Cursor personalizado en escritorio. */
    cursor: false,
    /** Botones .btn que se acercan al puntero. */
    magneticButtons: true,
    /** Scroll suavizado (Lenis). Apagado por defecto: el scroll nativo va igual de bien en Mac, PC y móvil.
     *  Actívalo solo si la web usa ScrollSequence, y pruébalo con un trackpad de Mac real. */
    smoothScroll: false as boolean,
  },
  /** Navegación principal */
  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contacto', href: '/#contacto' },
  ],
} as const;

export type Site = typeof site;
