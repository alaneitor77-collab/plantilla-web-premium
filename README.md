# Plantilla web premium

Base para webs y landings de alto nivel: **scroll cinematográfico con canvas**, **SEO técnico resuelto de serie** y **blog editorial en Markdown**. Astro + GSAP/ScrollTrigger + Lenis. Lighthouse 100/100/100/100 de partida.

## Empezar una web nueva (10 minutos)

1. **Repo:** en GitHub, *Use this template* (o copia el repo) → nuevo repo privado con el nombre del proyecto.
2. **Instalar:** `npm install` y `npm run dev` → <http://localhost:4321>.
3. **Configurar:** rellena `src/config/site.ts` (URL, nombre, descripción, contacto, redes, Schema). Todo el SEO sale de ahí.
4. **Marca:** colores y tipografías en `src/styles/global.css` (`:root`). Sustituye `public/favicon*`, `apple-touch-icon.png`, `og-default.jpg` (1200×630) y `site.webmanifest`.
5. **Escenas:** guarda los vídeos en `media-src/` (no se suben al repo) y convierte cada uno:
   ```bash
   npm run frames -- media-src/intro.mp4 intro            # 150 fotogramas escritorio / 75 móvil
   UPSCALE=1 npm run frames -- media-src/intro.mp4 intro  # con Real-ESRGAN x2 antes de exportar
   ```
   El script imprime el bloque `<ScrollSequence>` listo para pegar.
6. **Páginas:** edita `src/pages/index.astro`. Borra la escena demo (`public/frames/demo/`) y el artículo de ejemplo.
7. **Publicar:** en Cloudflare, *Workers & Pages → Create → Pages → Import an existing Git repository* → este repo. Build `npm run build`, salida `dist`, rama `main`. Cada push a `main` publica y cada rama tiene su vista previa.
8. **Dominio:** ver la sección de abajo y la capa 4 de `docs/GUIA-SEO.md`.
9. **Antes de entregar:** `docs/LANZAMIENTO.md` de principio a fin.

## Módulos incluidos

| Módulo | Cómo se activa | Guía |
| --- | --- | --- |
| **Legal RGPD/LSSI** (aviso legal, privacidad, cookies, primera capa en el formulario) | Rellenar `site.legal` | revisar con un profesional |
| **Analítica** Plausible / Umami (sin cookies) o GA4 (con banner automático) | `site.analytics.provider` | eventos de conversión incluidos |
| **Contactos** → Google Sheets + respuesta automática + CRM | Secretos en Cloudflare Pages | `docs/CONTACTOS.md` |
| **Microinteracciones** (transiciones entre páginas, cursor, botones magnéticos) | `site.features` | — |
| **Panel para el cliente** (Sveltia CMS en `/admin/`) | `public/admin/config.yml` | `docs/CMS.md` |
| **Checklist de lanzamiento** (foto, copy, móvil 4G real…) | — | `docs/LANZAMIENTO.md` |
| **Mantenimiento mensual** + plantilla de informe | — | `docs/MANTENIMIENTO.md` |

## Blog

```bash
npm run nuevo-articulo -- "Cómo elegir un buen proveedor"
```
Crea `src/content/blog/como-elegir-un-buen-proveedor.md` como borrador. Escribes el texto, cambias `draft: false`, haces push y está publicado con su Schema, OG, migas, índice, relacionados, RSS y sitemap. Las portadas van en `src/assets/blog/`.

## Qué hace cada pieza

| Archivo | Para qué |
| --- | --- |
| `src/config/site.ts` | Configuración única de marca y SEO |
| `src/components/SEO.astro` | Meta, OG, Twitter, canonical, robots, JSON-LD |
| `src/components/ScrollSequence.astro` | Escena de fotogramas en canvas + textos HTML por tramos de scroll |
| `src/components/HeroFoto.astro` | Portada con foto y acercamiento lento (opción por defecto, sin JS) |
| `src/components/VideoUnaVez.astro` | Vídeo corto que se reproduce una vez al entrar en pantalla |
| `src/components/FAQ.astro` | Preguntas frecuentes + Schema FAQPage |
| `src/components/Contact.astro` | Formulario → `functions/api/contacto.js` (antispam incluido) |
| `src/layouts/ArticleLayout.astro` | Plantilla editorial del blog |
| `src/scripts/motion.ts` | Lenis + ScrollTrigger + apariciones `data-reveal` |
| `scripts/frames.sh` | Vídeo → WebP escritorio/móvil + pósters |
| `docs/GUIA-SEO.md` | Método SEO completo por capas y checklist |

### ScrollSequence

```astro
<ScrollSequence
  id="intro"
  desktop={{ src: '/frames/intro/desktop/{i}.webp', count: 150 }}
  mobile={{ src: '/frames/intro/mobile/{i}.webp', count: 75 }}
  poster="/frames/intro/poster.webp"
  posterMobile="/frames/intro/poster-mobile.webp"
  posterAlt="Qué se ve en la escena"
  length={450}   // recorrido en vh
  priority       // solo la primera escena
>
  <div data-from="0" data-to="0.3"><h1>Titular</h1></div>
  <div data-from="0.4" data-to="0.7" data-align="right"><h2>…</h2><p>…</p></div>
</ScrollSequence>
```

- El póster es una `<img>` real: LCP rápido y lo que ve Google.
- Fotogramas de grueso a fino (1 de cada 8 primero), y solo cuando la escena se acerca.
- Móvil: la mitad de fotogramas y recorte vertical 9:16.
- Con «reducir movimiento», ahorro de datos o sin JS: póster fijo y textos en flujo normal.

## Dominio

Recomendado: **Cloudflare Registrar** (precio de coste, renovación sin subidas). Para `.es`, Dinahosting.
1. En el proyecto de Pages: *Custom domains → Set up a domain* → raíz y `www`. Si el dominio está en la misma cuenta de Cloudflare, los DNS se crean solos.
2. `www` → raíz con 301: *Rules → Redirect Rules* del dominio.
3. Actualiza `site.url` y da de alta Search Console.

## Comandos

| Comando | Acción |
| --- | --- |
| `npm run dev` | Desarrollo local |
| `npm run build` | Comprobación de tipos + build de producción |
| `npm run preview` | Ver el build |
| `npm run frames -- <vídeo> <escena> [n] [n_móvil]` | Generar fotogramas |
| `npm run nuevo-articulo -- "Título"` | Nuevo artículo (borrador) |
