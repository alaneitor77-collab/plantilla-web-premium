// Formulario de contacto (Cloudflare Pages Function): POST /api/contacto
// Guarda el contacto en Google Sheets (Apps Script: fila + respuesta automática + aviso) y, opcional, en un CRM.
// Variables en Cloudflare Pages (Settings → Variables and Secrets, tipo Secret):
//   SHEETS_WEBHOOK_URL, SHEETS_SECRET y, opcional, CRM_WEBHOOK_URL.

const s = (v, max = 2000) => String(v ?? '').trim().slice(0, max);

export async function onRequestPost({ request, env, waitUntil }) {
  const quiereJson = (request.headers.get('accept') || '').includes('application/json');
  const responder = (ok, status, msg) => quiereJson
    ? Response.json(ok ? { ok: true } : { ok: false, error: msg }, { status, headers: { 'Cache-Control': 'no-store' } })
    : new Response(null, { status: 303, headers: { Location: ok ? '/gracias/' : `/?error=${msg}#contacto`, 'Cache-Control': 'no-store' } });

  // Solo envíos desde la propia web
  const origin = request.headers.get('origin');
  let host = '';
  try { host = origin ? new URL(origin).host : ''; } catch { return responder(false, 403, 'origen'); }
  if (host && host !== new URL(request.url).host) return responder(false, 403, 'origen');

  let d;
  try {
    const ct = request.headers.get('content-type') || '';
    d = ct.includes('application/json') ? await request.json() : Object.fromEntries(await request.formData());
  } catch { return responder(false, 400, 'formato'); }

  // Trampa anti-spam: campo oculto que solo rellenan los bots → se finge éxito
  if (s(d['empresa-web'])) return responder(true, 200);

  const telefono = s(d.telefono, 40);
  const digitos = telefono.replace(/\D/g, '').length;
  const email = s(d.email, 200).toLowerCase();
  if (!s(d.nombre) || digitos < 6 || digitos > 15) return responder(false, 422, 'datos');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return responder(false, 422, 'email');
  if (s(d.canal) === 'Email' && !email) return responder(false, 422, 'email');
  if (!d.privacidad) return responder(false, 422, 'privacidad');

  const lead = {
    id: crypto.randomUUID(),
    form: 'contacto',
    fecha: new Date().toISOString(),
    nombre: s(d.nombre, 200),
    email,
    telefono: [s(d.prefijo, 6), telefono].filter(Boolean).join(' '),
    canal: s(d.canal, 40),
    franja: s(d.franja, 60),
    mensaje: s(d.mensaje),
    pagina: s(d.referrer, 300),
  };

  if (!env.SHEETS_WEBHOOK_URL) {
    console.error('Falta SHEETS_WEBHOOK_URL: el contacto no se ha guardado', lead.id);
    return responder(false, 503, 'config');
  }

  // La hoja es el único registro del contacto: si no se guarda, se avisa a quien escribe.
  // El secreto se limpia de espacios, comillas y del prefijo que se cuela al pegarlo desde un .env.
  const secret = String(env.SHEETS_SECRET || '').trim().replace(/^SHEETS_SECRET\s*=\s*/, '').replace(/^(['"])(.*)\1$/, '$2');
  const guardado = await post(env.SHEETS_WEBHOOK_URL.trim(), { secret, ...lead }, 'sheets', 25000);
  if (env.CRM_WEBHOOK_URL) waitUntil(post(env.CRM_WEBHOOK_URL.trim(), lead, 'crm', 15000));
  return guardado ? responder(true, 200) : responder(false, 502, 'envio');
}

// Cualquier otro método: 405
export const onRequest = () => new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });

async function post(url, data, nombre, ms) {
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      redirect: 'follow',
      signal: AbortSignal.timeout(ms),
    });
    const t = await r.text();
    // Apps Script responde 200 aunque falle: hay que mirar el cuerpo
    if (!r.ok || !/"ok":\s*true/.test(t) && nombre === 'sheets') { console.error(`[${nombre}] fallo`, r.status, t.slice(0, 300)); return false; }
    return true;
  } catch (e) {
    console.error(`[${nombre}] error`, e.message);
    return false;
  }
}
