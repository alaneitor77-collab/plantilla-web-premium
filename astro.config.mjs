// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { readdirSync, readFileSync } from 'node:fs';
import { site } from './src/config/site.ts';

/** lastmod real de cada artículo (updatedDate o pubDate) para el sitemap. */
const blogDir = './src/content/blog';
const lastmods = Object.fromEntries(
  readdirSync(blogDir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const fm = readFileSync(`${blogDir}/${f}`, 'utf8').split('---')[1] ?? '';
      const date = (fm.match(/^updatedDate:\s*"?([\d-]+)/m) ?? fm.match(/^pubDate:\s*"?([\d-]+)/m))?.[1];
      return [new URL(`/blog/${f.replace(/\.mdx?$/, '')}/`, site.url).href, date];
    })
    .filter(([, d]) => d),
);

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    mdx(),
    sitemap({
      // Las páginas con noindex no van al sitemap
      filter: (page) => !/\/(404|gracias)\/?$/.test(page),
      serialize: (item) => {
        const d = lastmods[item.url];
        return d ? { ...item, lastmod: new Date(d).toISOString() } : item;
      },
    }),
  ],
  image: { responsiveStyles: true },
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
});
