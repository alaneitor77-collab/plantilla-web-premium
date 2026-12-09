import type { APIRoute } from 'astro';

/** robots.txt automático. En deploy previews de Netlify bloquea todo para no duplicar contenido. */
export const GET: APIRoute = ({ site }) => {
  const isProduction = (process.env.CONTEXT ?? 'production') === 'production';
  const body = isProduction
    ? `User-agent: *\nAllow: /\nDisallow: /gracias/\nDisallow: /admin/\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
