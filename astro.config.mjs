// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://fixedr.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // FXR-3379: English under `/`, German under `/de/`. No prefix for the default locale,
  // so every existing English URL stays exactly where it is.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
