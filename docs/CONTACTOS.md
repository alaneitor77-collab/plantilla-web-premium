# Gestión de contactos

Flujo: **formulario → Netlify Forms → (función) → Google Sheets + respuesta automática al cliente → CRM opcional**.

## Campos
Nombre, email y teléfono obligatorios (prefijo +34 por defecto), canal preferido (WhatsApp, llamada o email) y franja horaria opcional. El teléfono es el dato que más convierte: no lo hagas opcional salvo que el cliente lo pida.

## 1. Básico (sin configurar nada)
- Los envíos aparecen en Netlify → *Forms → contacto*.
- Avisos por email: Netlify → *Project configuration → Notifications → Emails and webhooks → Form submission notifications*. Añade el email del cliente y el tuyo.
- Antispam: campo trampa (honeypot) incluido. Si llega spam, activa reCAPTCHA de Netlify o Akismet en el mismo panel.

## 2. Hoja de cálculo y respuesta automática (gratis)
1. En la cuenta de Google **del cliente**: nueva hoja → *Extensiones → Apps Script*.
2. Pega `integrations/google-apps-script.gs`, cambia `CONFIG` (secreto, nombre, email de respuesta, asunto).
3. *Implementar → Nueva implementación → Aplicación web* (Ejecutar como: Yo · Acceso: Cualquier usuario). Copia la URL.
4. Netlify → *Environment variables*: `SHEETS_WEBHOOK_URL` = URL y `SHEETS_SECRET` = el secreto.
5. Vuelve a desplegar y haz un envío de prueba. Debe aparecer la fila y llegarte el email.

La respuesta automática sale de la cuenta de Gmail del cliente (límite: 100 emails al día en cuentas gratuitas y 1.500 en Workspace), así que llega a la bandeja de entrada y no a spam.

## 3. CRM (opcional)
`CRM_WEBHOOK_URL` recibe el mismo JSON (`nombre`, `email`, `telefono` con prefijo, `canal`, `franja`, `mensaje`, `fecha`, `pagina`, `form`). Sirve para:
- **HubSpot / Pipedrive / Brevo:** mediante Make o Zapier (webhook → crear contacto).
- **Notion o Airtable:** igual, con Make.

## 4. Medición
Cada envío cuenta como conversión «Contacto» en la analítica (al llegar a `/gracias/`). Los clics en WhatsApp, teléfono y email también se miden solos.
