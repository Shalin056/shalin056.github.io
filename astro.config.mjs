import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
export default defineConfig({
  site: 'https://shalin056.github.io',
  integrations: [react()],
  devToolbar: { enabled: false },
  // Browsers refuse anything not listed here. Only film posters come from another site.
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data: https://image.tmdb.org", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'", "object-src 'none'"],
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
