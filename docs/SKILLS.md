# Skills de diseño incluidas

Las skills son manuales de instrucciones que Claude lee solo cuando la tarea encaja. Viven en `.claude/skills/` y viajan con cada web que se cree a partir de esta plantilla, así que cualquier sesión de Claude Code que trabaje en el repo las tiene sin instalar nada.

| Skill | Para qué | Cómo pedirla |
|---|---|---|
| `impeccable` (pbakaus/impeccable, Apache 2.0) | Dirección de arte, quitar "aspecto IA", crítica puntuada y auditoría (accesibilidad, rendimiento, responsive) con detector de 62 patrones genéricos | «/impeccable critique la home», «/impeccable audit», «/impeccable polish el hero», «/impeccable bolder las tarjetas» |
| `frontend-design` (anthropics/skills, Apache 2.0) | Decidir paleta, tipografía y layout propios del cliente antes de programar | Se activa sola al diseñar una sección nueva |
| `choreograph` (emilkowalski/skills, MIT) | Coordinar entradas de varios elementos (hero, listas, pasos) | «coordina la entrada del hero» |
| `review-animations` | Revisión estricta de animaciones | «/review-animations» |
| `improve-animations` | Mejorar animaciones existentes | «mejora las animaciones de la sección X» |
| `find-animation-opportunities` | Proponer dónde sí y dónde no animar | «¿qué podría animarse aquí?» |
| `animation-performance` | Animaciones fluidas (compositor, sin tirones) | «el scroll va a tirones» |
| `scroll-film` (Moh4696/open-3d-skills, MIT) | Películas con scroll a partir de clips IA: encadenar sin cortes, versión móvil, presupuesto de carga | «monta la escena 2 como scroll-film» |
| `motion-assets` | Planificar imágenes y vídeos IA (Higgsfield, Kling) con prompts y coste antes de gastar | Se activa al generar assets |
| `alpha-cutout` | Vídeo con fondo transparente compatible con Safari | «quita el fondo a este clip» |
| `site-check` | Prueba en Chromium y Safari, móvil/tablet/escritorio, hoja de capturas | «revisa la web en Safari y móvil» |
| `frame-capture` | Grabar la web a 60 fps en MP4 (demos, redes) | «graba un vídeo del scroll» |
| `cursor-rig` | Retrato o personaje que sigue al ratón | «que el retrato mire al cursor» |
| `threejs-scene`, `exploded-view`, `render-reel` | Escenas 3D, despiece de producto con scroll, reels de producto | «hazlo en 3D» |
| `cro` (coreyhaines31/marketingskills, MIT) | Optimizar conversión de la página | «¿por qué no convierte la landing?» |
| `copywriting` | Textos de venta | «reescribe el hero» |
| `seo-audit`, `ai-seo` | Auditoría SEO y visibilidad en buscadores IA (ChatGPT, Perplexity) | «audita el SEO» |
| `fix-layout-shift` | Quitar saltos de maquetación (CLS) | «la página salta al cargar» |

`impeccable` descarga su motor (un binario) desde las releases de GitHub la primera vez que se usa; queda en caché.

Uso recomendado en cada web: `/impeccable init` al empezar (crea PRODUCT.md), `frontend-design` en el concepto, `choreograph` en el hero, y `/impeccable critique` + `/impeccable audit` antes del QA final.

## Ampliación 360 (11/12/2026)

| Skill | Para qué |
|---|---|
| `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`, `gsap-plugins`, `gsap-utils` (greensock/gsap-skills, oficial, MIT) | GSAP y ScrollTrigger bien usados: pin, scrub, matchMedia, reduced-motion, rendimiento |
| `performance`, `core-web-vitals`, `accessibility`, `best-practices`, `seo`, `web-quality-audit` (addyosmani/web-quality-skills, MIT) | Calidad web según Lighthouse: LCP, INP, CLS, WCAG 2.2, seguridad y SEO técnico |
| `astro-seo`, `content-seo`, `metadata-check` (jdevalk/skills, Joost de Valk, MIT) | SEO específico de Astro, contenido y metadatos |
| `jury` (juliobsz/skills, MIT) | Puntúa la web como un jurado de Awwwards con capturas, LCP, CLS, FPS y axe |

### Plugins (se instalan solos al abrir el repo en Claude Code, fijados a una versión)
- `claude-seo` (AgriciDaniel, MIT): 29 sub-skills de SEO: técnico, schema, imágenes, sitemap, local, contenido E-E-A-T, clusters de palabras clave, plan SEO. Uso: `/seo audit <url>`, `/seo schema`, `/seo plan`.
- `claude-blog` (AgriciDaniel, MIT): estrategia de blog, briefs, clusters, redacción con fuentes actuales, fact-check, chequeo SEO. Uso: `/blog strategy`, `/blog brief "tema"`, `/blog write`.
Se configuran en `.claude/settings.json`; Claude Code pide confirmación la primera vez.
