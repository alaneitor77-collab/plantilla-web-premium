/**
 * GOOGLE SHEETS + RESPUESTA AUTOMÁTICA (gratis, sin claves de API en el repo)
 *
 * 1. Crea una hoja de cálculo en la cuenta de Google del cliente.
 * 2. Extensiones → Apps Script → pega este archivo → cambia CONFIG.
 * 3. Implementar → Nueva implementación → Tipo «Aplicación web»
 *    · Ejecutar como: Yo   · Quién tiene acceso: Cualquier usuario
 *    Autoriza los permisos y copia la URL.
 * 4. En Cloudflare Pages (Settings → Variables and Secrets): SHEETS_WEBHOOK_URL = esa URL, SHEETS_SECRET = el mismo valor que CONFIG.secret.
 * 5. Haz un envío de prueba desde la web.
 */
const CONFIG = {
  secret: 'CAMBIA-ESTE-SECRETO-LARGO',
  sheetName: 'Contactos',
  // Respuesta automática al cliente (deja autoReply en false para desactivarla)
  autoReply: true,
  fromName: 'Marca Ejemplo',
  replyTo: 'hola@ejemplo.com',
  subject: 'Hemos recibido tu mensaje',
  // Aviso interno por cada contacto (email del cliente). Vacío para desactivar.
  notify: '',
};

function doPost(e) {
  const data = JSON.parse(e.postData.contents || '{}');
  if (data.secret !== CONFIG.secret) return json({ ok: false, error: 'secret' });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.sheetName) || ss.insertSheet(CONFIG.sheetName);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Fecha', 'Nombre', 'Email', 'Teléfono', 'Canal preferido', 'Mejor momento', 'Mensaje', 'Formulario', 'Página', 'Estado', 'ID']);
    sheet.setFrozenRows(1);
  }
  sheet.appendRow([new Date(data.fecha || Date.now()), data.nombre, data.email, "'" + (data.telefono || ''), data.canal, data.franja, data.mensaje, data.form, data.pagina, 'Nuevo', data.id]);

  const nombre = String(data.nombre || '').split(' ')[0];
  const via = { WhatsApp: 'por WhatsApp', Llamada: 'por teléfono', Email: 'por email' }[data.canal] || '';
  const cuando = data.franja ? ' (' + String(data.franja).toLowerCase() + ')' : '';
  if (CONFIG.autoReply && data.email) {
    MailApp.sendEmail({
      to: data.email,
      name: CONFIG.fromName,
      replyTo: CONFIG.replyTo,
      subject: CONFIG.subject,
      htmlBody:
        '<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6;color:#1a1a1a;max-width:520px">' +
        '<p>Hola' + (nombre ? ' ' + escape_(nombre) : '') + ',</p>' +
        '<p>Gracias por escribirnos. Hemos recibido tu mensaje y te contactaremos personalmente' + (via ? ' ' + via + escape_(cuando) : '') + ' en menos de 24 horas laborables.</p>' +
        '<p>Si es urgente, responde directamente a este correo.</p>' +
        '<p>Un saludo,<br>' + escape_(CONFIG.fromName) + '</p>' +
        '</div>',
    });
  }
  if (CONFIG.notify) {
    MailApp.sendEmail({
      to: CONFIG.notify,
      subject: 'Nuevo contacto: ' + data.nombre,
      replyTo: data.email || CONFIG.replyTo,
      body: [data.nombre, data.telefono, data.email, 'Prefiere: ' + data.canal + ' ' + (data.franja || ''), '', data.mensaje, '',
        'WhatsApp: https://wa.me/' + String(data.telefono || '').replace(/\D/g, ''), ss.getUrl()].join('\n'),
    });
  }
  return json({ ok: true });
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function escape_(s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}
