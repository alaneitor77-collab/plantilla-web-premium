# Panel de contenidos para el cliente

El cliente entra en `https://SU-DOMINIO/admin/`, escribe o edita artículos con un editor visual, sube imágenes y pulsa **Publicar**. Cada cambio es un commit en GitHub y Cloudflare publica solo en 1–2 minutos. Sin base de datos ni cuotas.

Usamos **Sveltia CMS** (compatible con Decap, más rápido y mantenido). Decap con Git Gateway está obsoleto, así que conectamos directamente con GitHub.

## Configuración (una vez por web, 10 minutos)

1. **`public/admin/config.yml`**: cambia `repo`, `site_url` y `display_url`.
2. **App OAuth de GitHub** (una sola vez para todas las webs, o una por cliente):
   GitHub → Settings → Developer settings → OAuth Apps → *New OAuth App*
   - Homepage URL: `https://SU-DOMINIO`
   - Authorization callback URL: `https://sveltia-cms-auth.SUBDOMINIO.workers.dev/callback`
   - Copia el *Client ID* y genera un *Client secret*.
3. **Worker de acceso** (una vez para todas las webs): despliega [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) en Cloudflare, añade `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` y `ALLOWED_DOMAINS` (los dominios de las webs) y pon su URL en `base_url` de `config.yml`.
4. **Acceso del cliente:** crea o pide su cuenta de GitHub (gratis) y añádela al repo como colaborador con permiso *Write* (repo → Settings → Collaborators).
5. Entra en `/admin/`, pulsa *Iniciar sesión con GitHub* y prueba a crear un borrador.

Alternativa sin OAuth: el panel permite entrar con un *token de acceso personal* de GitHub (fine-grained, solo ese repo, permiso Contents: read and write). Vale para ti, pero al cliente le resulta menos cómodo.

## Qué puede editar

- **Blog:** todos los campos con ayudas (título, descripción para Google, portada, FAQ…). Los artículos nuevos nacen como borrador.
- **Ampliar:** cualquier colección de `src/content/` (propiedades, proyectos, testimonios, equipo) se añade a `config.yml` con sus campos. Para colecciones nuevas, define también su esquema en `src/content.config.ts`.

## Buenas prácticas

- La primera vez, haz una videollamada de 15 minutos con el cliente y crea un artículo con él.
- Las portadas, en JPG o WebP de 1600–2400 px de ancho. La web las optimiza sola.
- Si el cliente rompe algo, todo está en el historial de GitHub y se puede volver atrás.
