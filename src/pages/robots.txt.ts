import type { APIRoute } from 'astro';
import { isProduction } from '../scripts/env';

/** robots.txt automático. En las vistas previas bloquea todo para no duplicar contenido. */
export const GET: APIRoute = ({ site }) => {
  const body = isProduction
    ? `User-agent: *\nAllow: /\nDisallow: /gracias/\nDisallow: /admin/\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
