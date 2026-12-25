# Gestión de contactos

Flujo: **formulario → `functions/api/contacto.js` (Cloudflare Pages) → Google Sheets + respuesta automática + aviso → CRM opcional**.

## Campos
Obligatorios: nombre, teléfono (prefijo +34 por defecto) y canal preferido. El email solo se exige si eligen que les escriban por email. Franja y mensaje son opcionales. Cada campo obligatorio de más resta contactos.

## 1. Hoja, respuesta automática y aviso (gratis)
1. En la cuenta de Google **del cliente**: hoja nueva → *Extensiones → Apps Script*.
2. Pega `integrations/google-apps-script.gs` y cambia `CONFIG` (secreto, nombre, respuesta, asunto y `notify` = email que recibe los avisos).
3. *Implementar → Nueva implementación → Aplicación web* (Ejecutar como: Yo · Acceso: Cualquier usuario). Copia la URL que acaba en `/exec`.
4. Cloudflare Pages → *Settings → Variables and Secrets* (tipo Secret): `SHEETS_WEBHOOK_URL` y `SHEETS_SECRET`. Pega solo el valor, sin el nombre ni comillas.
5. Vuelve a desplegar y haz un envío real. Debe aparecer la fila y llegar los dos emails. Borra la fila de prueba.

Avisos:
- Si el navegador tiene varias cuentas de Google abiertas, el Apps Script ligado a la hoja puede fallar. Usa una ventana con solo la cuenta del cliente, o un script independiente que abra la hoja por su ID.
- Para cambiar el código sin cambiar la URL: *Gestionar implementaciones → editar → Nueva versión*.
- El primer envío tras un despliegue puede tardar más.
- Llegará algo de spam de agencias aunque haya trampa anti-bots.

## 2. CRM (opcional)
`CRM_WEBHOOK_URL` recibe el mismo JSON (`id`, `nombre`, `email`, `telefono`, `canal`, `franja`, `mensaje`, `fecha`, `pagina`, `form`). Sirve para HubSpot, Pipedrive o Brevo mediante Make o Zapier.

## 3. Medición
Cada envío cuenta como conversión «Contacto» al llegar a `/gracias/`. Los clics en WhatsApp, teléfono y email se miden solos.

## Prueba en local
Crea `.dev.vars` con las variables y ejecuta `npm run build && npx wrangler pages dev dist`.
