# Checklist de lanzamiento · nivel top

Repásala entera antes de dar una web por terminada. Lo que no es código es lo que más diferencia una web buena de una top.

## 1. Contenido y marca
- [ ] **Fotografía real** del cliente: retrato profesional (luz natural, fondo coherente con la marca) y 5–10 fotos de su trabajo o entorno. Si no hay, sesión antes de lanzar. Es lo que más eleva la percepción, por encima de cualquier animación.
- [ ] Imágenes de IA solo para atmósfera, nunca para fingir personas, oficinas o resultados del cliente.
- [ ] Logotipo en SVG, favicon y OG propios.

## 2. Copywriting de conversión
- [ ] **Titular:** resultado concreto para el cliente ideal, no un eslogan. Prueba: ¿lo entendería alguien en 5 segundos?
- [ ] **Subtítulo:** cómo y para quién, con la búsqueda principal.
- [ ] **Prueba social real** cerca del primer CTA: cifras verificables, testimonios con nombre y foto, logos, prensa.
- [ ] **Objeciones resueltas** en la FAQ (precio, plazos, riesgos, «¿por qué tú?»).
- [ ] **Un CTA principal** repetido 3–4 veces con el mismo verbo, y uno secundario de bajo compromiso (WhatsApp, descargar guía).
- [ ] Textos en segunda persona, frases cortas, cero relleno. Lee la página en voz alta.
- [ ] Ortografía revisada.

## 3. Legal (España)
- [ ] `site.legal` completo (titular, NIF, domicilio, email). Ningún `[corchete]` visible.
- [ ] Aviso legal, privacidad y cookies revisados por un profesional (los textos de la plantilla son orientativos).
- [ ] Casilla de privacidad sin marcar por defecto y primera capa RGPD bajo el formulario.
- [ ] Si hay GA4 u otras cookies no técnicas: banner activo, con Rechazar tan visible como Aceptar.

## 4. Medición y contactos
- [ ] Analítica configurada y probada (visita y evento «Contacto» visibles en el panel).
- [ ] Avisos de cada contacto al email del cliente (`notify` en el Apps Script).
- [ ] Hoja de contactos y respuesta automática probadas con un envío real.
- [ ] Search Console y sitemap enviado (ver GUIA-SEO.md).

## 5. Diseño y detalle
- [ ] Ritmo vertical coherente; nada pegado ni flotando.
- [ ] Estados hover y foco en todo lo clicable.
- [ ] Páginas 404 y /gracias con el mismo cuidado que la home.
- [ ] Transiciones entre páginas activas y suaves.
- [ ] Sin textos huérfanos feos en titulares (una palabra sola en la última línea).

## 6. Rendimiento real
- [ ] Lighthouse móvil: Rendimiento ≥ 90, resto 100.
- [ ] **Prueba en un móvil de gama media real** con 4G (o en Chrome DevTools: *Fast 4G* + CPU 4× más lenta):
  - el titular aparece en menos de 2,5 s,
  - el scroll de la escena no da tirones,
  - no se calienta ni se come la batería en 1 minuto.
- [ ] iPhone Safari y Android Chrome: menú, formulario y escenas.
- [ ] Peso total de fotogramas por escena: ≤ 8 MB escritorio, ≤ 3 MB móvil.
- [ ] Probado con «reducir movimiento» activado.

## 7. Técnica final
- [ ] `site.url` con el dominio definitivo; `www` redirige a la raíz con 301 y el `.pages.dev` lleva `noindex`.
- [ ] Consola limpia en todas las páginas.
- [ ] Rich Results Test sin errores.
- [ ] Panel `/admin/` configurado si el cliente va a editar.
- [ ] ZIP del proyecto y lista de mejoras v2 entregados.
