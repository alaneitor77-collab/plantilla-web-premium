# Plan de mantenimiento mensual

Servicio recurrente para el cliente. Propuesta de niveles (ajusta precios a tu mercado):

| Plan | Incluye |
| --- | --- |
| **Esencial** | Actualizaciones de dependencias, comprobación de formularios y copias, informe mensual, 1 h de cambios |
| **Crecimiento** | Esencial + 2 artículos SEO al mes + mejora de 1 página según datos |
| **Premium** | Crecimiento + nueva escena o campaña trimestral + soporte prioritario |

## Tareas cada mes (≈ 1–2 h)
- [ ] `npm outdated` → actualizar dependencias menores, `npm run build`, revisar el preview y publicar.
- [ ] Probar el formulario de contacto de punta a punta (Netlify → hoja → respuesta automática).
- [ ] Copia de seguridad: el repo en GitHub es la copia del código y del contenido. Exportar la hoja de contactos a CSV.
- [ ] Search Console: errores de indexación, búsquedas nuevas con impresiones.
- [ ] Lighthouse móvil de la home y de una página interna.
- [ ] Revisar caducidad del dominio y del certificado (Netlify lo renueva solo).
- [ ] Publicar los artículos del mes.
- [ ] Enviar el informe.

## Plantilla de informe mensual

> **Informe de [mes] · [Cliente]**
>
> **Resumen en una frase:** [p. ej. «Las visitas desde Google crecen un 34 % y llegan 12 contactos, 4 más que en octubre.»]
>
> | Métrica | Este mes | Mes anterior | Variación |
> | --- | --- | --- | --- |
> | Visitas | | | |
> | Visitas desde Google | | | |
> | Contactos (formulario) | | | |
> | Clics en WhatsApp / teléfono | | | |
> | Tasa de conversión (contactos / visitas) | | | |
> | Posición media en Google | | | |
>
> **Lo que hemos hecho:** [actualizaciones, artículos publicados, mejoras]
>
> **Búsquedas destacadas:** [3 búsquedas con más impresiones y su posición]
>
> **Próximo mes:** [2–3 acciones concretas]
