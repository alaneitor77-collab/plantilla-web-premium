# Guía SEO — método para todas las webs

Cuatro capas, de más a menos base. La capa 1 viene hecha en la plantilla; las demás se trabajan en cada proyecto.

> **Regla de oro:** sin dominio propio el SEO apenas cuenta. Google casi no posiciona subdominios `*.netlify.app`. Compra el dominio antes de publicar en serio.

---

## Capa 1 · Técnico (ya resuelto en la plantilla)

| Qué | Dónde | Estado |
| --- | --- | --- |
| Título, descripción, canonical, robots | `src/components/SEO.astro` | ✅ automático |
| Open Graph + Twitter Card (1200×630) | `site.ogImage` / portada del artículo | ✅ automático |
| Schema.org: entidad (Person/Organization/LocalBusiness…), WebSite | `src/config/site.ts` → `schema` | ✅ configurable |
| Schema FAQPage, BlogPosting, BreadcrumbList | componentes `FAQ`, `ArticleLayout` | ✅ automático |
| sitemap.xml con `lastmod` real de los artículos | `astro.config.mjs` | ✅ automático |
| robots.txt (y bloqueo total en deploy previews) | `src/pages/robots.txt.ts` | ✅ automático |
| `noindex` en previews, 404 y /gracias | `SEO.astro` | ✅ automático |
| RSS del blog | `/rss.xml` | ✅ automático |
| Favicon SVG/ICO, apple-touch-icon, manifest | `public/` | 🔁 cambiar por marca |
| Fuentes autoalojadas y precargadas | `BaseLayout.astro` | ✅ |
| Imágenes del blog a WebP/AVIF con `srcset` | `astro:assets` | ✅ automático |
| Scroll cinematográfico sin penalizar el LCP | `ScrollSequence.astro` | ✅ póster `<img>` + carga progresiva |
| Accesibilidad (saltar al contenido, foco, contraste, reduced-motion) | global | ✅ |
| Caché larga de fotogramas y assets, cabeceras de seguridad | `netlify.toml` | ✅ |

**Al empezar cada web, revisa:**
- [ ] `site.ts` completo (URL final, nombre, descripción, contacto, redes, tipo de Schema, dirección si es negocio local).
- [ ] Un solo `<h1>` por página, con la búsqueda principal.
- [ ] Todo texto importante es HTML (nunca dentro del vídeo).
- [ ] `posterAlt` de cada escena describe lo que se ve.
- [ ] Imagen OG propia (1200×630) en `public/og-default.jpg`.
- [ ] Favicons de la marca.
- [ ] Lighthouse móvil: Rendimiento ≥ 90, resto 100. LCP < 2,5 s, CLS < 0,1.
- [ ] Validar Schema en <https://search.google.com/test/rich-results>.

---

## Capa 2 · Palabras clave y estructura

1. **Lista de búsquedas reales.** Parte de lo que preguntan los clientes. Amplía con:
   - Autocompletado de Google y «Otras preguntas de los usuarios».
   - Google Search Console (cuando haya datos).
   - Google Keyword Planner (gratis con cuenta de Ads) o Ubersuggest / Semrush (freemium).
2. **Agrupa por intención:** informativa («cómo invertir en…»), comercial («mejor zona para…»), transaccional («asesor inmobiliario en…»), marca.
3. **Una búsqueda principal por página.** Si dos páginas atacan lo mismo, se canibalizan: fusiona.
4. **Arquitectura:**
   - Home → marca + búsqueda transaccional principal.
   - Una página por servicio, zona o producto que merezca posicionar por sí solo (`src/pages/servicio.astro`).
   - Blog → búsquedas informativas, enlazando a las páginas de servicio.
5. **URLs cortas y en minúscula**, sin fechas ni palabras vacías: `/blog/impuestos-dubai-residentes-espana/`.
6. **Enlaces internos:** cada página nueva recibe al menos 2 enlaces desde otras.

Plantilla de mapa de palabras clave (cópiala a una hoja de cálculo):

| URL | Búsqueda principal | Variantes | Intención | Estado |
| --- | --- | --- | --- | --- |
| / | | | transaccional | |
| /blog/… | | | informativa | |

---

## Capa 3 · Contenido (blog)

- **Arranque:** 3 artículos que respondan las 3 preguntas que más se repiten.
- **Ritmo:** 2 artículos al mes. Constancia > volumen.
- **Crear uno:** `npm run nuevo-articulo -- "Título"` → escribir → `draft: false` → push.
- **Estructura** (ver el artículo de ejemplo):
  - Título con la búsqueda al principio, ≈ 60 caracteres.
  - Descripción 120–160 caracteres con motivo para hacer clic.
  - Primer párrafo = respuesta directa.
  - 3–6 H2, cada uno una sub-pregunta.
  - Datos, ejemplos, cifras y experiencia propia (E-E-A-T: experiencia, conocimiento, autoridad, confianza).
  - 2–4 enlaces internos + 1–2 externos a fuentes oficiales.
  - `faqs` al final si hay preguntas cortas relacionadas.
  - Portada con `coverAlt`.
- **Actualizar** los artículos que ya tienen tráfico (añade `updatedDate`): suele rendir más que escribir uno nuevo.
- **Autor:** si es marca personal, pon `author` con su nombre y una página «Sobre mí» con su trayectoria.

---

## Capa 4 · Autoridad y presencia

Depende del cliente y del tiempo, no del código.

- [ ] **Dominio propio** conectado y versión única (redirección 301 de `*.netlify.app` y de `www`/sin `www`; ver `netlify.toml`).
- [ ] **Google Search Console:** verificar por DNS (registro TXT), enviar `sitemap-index.xml`, revisar «Páginas» y «Rendimiento» cada mes.
- [ ] **Bing Webmaster Tools:** importar desde Search Console (2 minutos).
- [ ] **Perfil de Empresa en Google** (si hay negocio físico o zona de servicio): mismo nombre, teléfono y web que en `site.ts`.
- [ ] **Reseñas:** pedirlas a clientes reales de forma sistemática.
- [ ] **Enlaces:** perfiles en directorios del sector, entrevistas, colaboraciones, medios locales, podcasts. Calidad > cantidad. Nunca comprar enlaces.
- [ ] **Redes coherentes:** todas enlazan a la web y aparecen en `site.social` (alimenta el `sameAs` del Schema).
- [ ] **Analítica respetuosa:** Netlify Analytics, Plausible o Umami (sin cookies, sin banner). Con GA4 hace falta banner de consentimiento.

---

## Calendario tipo tras publicar

| Cuándo | Qué |
| --- | --- |
| Día 1 | Search Console + sitemap, Bing, Perfil de Empresa, comprobar indexación de la home |
| Semana 1 | 3 artículos iniciales publicados |
| Mes 1–3 | 2 artículos/mes, primeras reseñas, 3–5 enlaces de calidad |
| Mes 3 | Revisar Search Console: búsquedas con impresiones y pocos clics → mejorar títulos y descripciones |
| Cada 6 meses | Actualizar los artículos con más tráfico |

El SEO tarda de 3 a 6 meses en notarse. Lo que más acelera: dominio propio, contenido que responde mejor que la competencia y enlaces de sitios reales del sector.
