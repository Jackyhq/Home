import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import { isEnglish, localeSite } from './src/i18n/config.ts';

// Extra dev-server hostnames, comma separated, e.g. ASTRO_ALLOWED_HOSTS=terminal.local,my-mac.local
const allowedHosts = (process.env.ASTRO_ALLOWED_HOSTS ?? 'terminal.local')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  site: localeSite.url,
  outDir: isEnglish ? './dist-en' : './dist',
  output: 'static',
  compressHTML: true,
  integrations: [
    icon({
      include: {
        ph: ['arrow-down', 'arrow-right', 'arrow-up-right'],
      },
    }),
    sitemap(),
  ],
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts,
    },
  },
});
