// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sanesingenieria.com',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !/politica-|aviso-legal|\/404/.test(page),
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize(item) {
        item.priority = item.url === 'https://sanesingenieria.com/' ? 1 : item.url.includes('/servicios/') ? 0.9 : 0.5;
        return item;
      },
    }),
  ],
});
