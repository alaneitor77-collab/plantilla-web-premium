/**
 * Se ejecuta sola cada vez que llega un envío de Netlify Forms (nombre de archivo reservado).
 *
 * Variables de entorno (Netlify → Site configuration → Environment variables):
 *  - SHEETS_WEBHOOK_URL  URL del Google Apps Script (integrations/google-apps-script.gs):
 *                        añade la fila a la hoja y manda la respuesta automática al cliente.
 *  - SHEETS_SECRET       Secreto compartido con el script (cualquier texto largo).
 *  - CRM_WEBHOOK_URL     (opcional) Webhook de un CRM o de Make/Zapier: recibe el mismo JSON.
 * Sin variables configuradas no hace nada: el envío sigue llegando al panel de Netlify y al email.
 */
export default async (req) => {
  const { payload } = await req.json();
  const d = payload?.data ?? {};
  const lead = {
    form: payload?.form_name ?? 'contacto',
    fecha: payload?.created_at ?? new Date().toISOString(),
    nombre: d.nombre ?? '',
    email: d.email ?? '',
    telefono: [d.prefijo, d.telefono].filter(Boolean).join(' ').trim(),
    canal: d.canal ?? '',
    franja: d.franja ?? '',
    mensaje: d.mensaje ?? '',
    pagina: d.referrer ?? payload?.site_url ?? '',
  };

  const jobs = [];
  if (process.env.SHEETS_WEBHOOK_URL) {
    jobs.push(post(process.env.SHEETS_WEBHOOK_URL, { secret: process.env.SHEETS_SECRET ?? '', ...lead }, 'Sheets'));
  }
  if (process.env.CRM_WEBHOOK_URL) {
    jobs.push(post(process.env.CRM_WEBHOOK_URL, lead, 'CRM'));
  }
  await Promise.all(jobs);
  return new Response('ok');
};

async function post(url, body, label) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      redirect: 'follow',
    });
    if (!res.ok) console.error(`${label}: HTTP ${res.status}`);
  } catch (e) {
    console.error(`${label}: ${e.message}`);
  }
}
