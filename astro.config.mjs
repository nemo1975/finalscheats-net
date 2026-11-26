import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { CHECKOUT_URLS } from './src/config/checkout-redirects.mjs';

export default defineConfig({
  site: 'https://finalcheats.net',
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/the-finals-hacks/',
    '/cheats/lite/': '/the-finals-hacks/',
    '/cheats/pro/': '/the-finals-hacks/',
    '/cheats/elite/': '/products/the-finals-cheats/complete/',
    '/cheats/compare/': '/forum/',
    '/products/fortnite-cheats/': '/the-finals-hacks/',
    '/products/dota-2-cheats/': '/the-finals-hacks/',
    '/contact/': '/support/',
    '/faq/': '/the-finals-cheats-faq/',
    '/products/the-finals-cheats/': '/the-finals-hacks/',
    '/products/the-finals-cheats/aimbot/': '/the-finals-aimbot/',
    '/products/the-finals-cheats/esp-wallhack/': '/the-finals-esp/',
    '/products/battlefield-6-cheats/': '/the-finals-hacks/',
    '/products/battlefield-6-cheats/complete/': '/products/the-finals-cheats/complete/',
    '/products/battlefield-6-cheats/aimbot/': '/the-finals-aimbot/',
    '/products/battlefield-6-cheats/esp-wallhack/': '/the-finals-esp/',
    '/go/the-finals/': CHECKOUT_URLS.thefinals,
    '/blog/best-battlefield-6-cheats/': '/blog/best-the-finals-cheats/',
    '/blog/battlefield-6-aimbot-esp-features/': '/blog/the-finals-aimbot-esp-features/',
    '/blog/battlefield-6-cheat-pricing/': '/blog/the-finals-cheat-pricing/',
    '/blog/battlefield-6-esp-wallhack-explained/': '/blog/the-finals-esp-wallhack-explained/',
    '/blog/battlefield-6-cheat-setup-guide/': '/blog/the-finals-cheat-setup-guide/',
    '/blog/battlefield-6-ban-risk-explained/': '/blog/the-finals-ban-risk-explained/',
    '/blog/how-to-choose-a-battlefield-6-cheat-provider/': '/blog/how-to-choose-a-the-finals-cheat-provider/',
    '/blog/battlefield-6-config-presets/': '/blog/the-finals-config-presets/',
    '/blog/battlefield-6-hwid-reset-guide/': '/blog/the-finals-hwid-reset-guide/',
    '/blog/battlefield-6-cheat-troubleshooting-faq/': '/blog/the-finals-cheat-troubleshooting-faq/',
    '/blog/battlefield-6-bot-lobbies-and-casual-play/': '/blog/the-finals-practice-and-casual-play/',
    '/blog/battlefield-6-free-vs-paid-cheats/': '/blog/the-finals-free-vs-paid-cheats/',
    '/forum/vehicle-esp-worth-it-on-conquest/': '/forum/health-bars-worth-it-on-cashout/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
