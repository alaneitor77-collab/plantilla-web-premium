/** ¿Es la web publicada? Las vistas previas por rama de Cloudflare Pages no se indexan ni se miden. */
export const isProduction = process.env.CF_PAGES ? process.env.CF_PAGES_BRANCH === 'main' : true;
