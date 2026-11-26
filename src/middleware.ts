import { defineMiddleware } from 'astro:middleware';
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';

export const onRequest = defineMiddleware((context, next) => {
  const url = new URL(context.request.url);
  const destination = resolveCheckoutPathRedirect(url.pathname);
  if (destination) {
    return context.redirect(destination, 302);
  }

  const legacyHubs = ['/products/fortnite-cheats', '/products/battlefield-6-cheats', '/products/the-finals-cheats'];
  for (const prefix of legacyHubs) {
    if (!url.pathname.startsWith(prefix)) continue;
    const rest = url.pathname.slice(prefix.length);
    if (rest === '/complete' || rest.startsWith('/complete/')) break;
    if (rest === '/aimbot' || rest.startsWith('/aimbot/')) {
      return context.redirect('/the-finals-aimbot/', 301);
    }
    if (rest === '/esp-wallhack' || rest.startsWith('/esp-wallhack/')) {
      return context.redirect('/the-finals-esp/', 301);
    }
    return context.redirect('/the-finals-hacks/', 301);
  }

  if (url.pathname === '/faq' || url.pathname === '/faq/') {
    return context.redirect('/the-finals-cheats-faq/', 301);
  }

  return next();
});
