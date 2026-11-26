/** Static path redirects (301). Keys are pathname without query/hash. */
const FINALS_HUB = '/the-finals-hacks/';
const FINALS_COMPLETE = '/products/the-finals-cheats/complete/';

export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/cheats', FINALS_HUB],
  ['/cheats/', FINALS_HUB],
  ['/cheats/lite', FINALS_HUB],
  ['/cheats/lite/', FINALS_HUB],
  ['/cheats/pro', FINALS_HUB],
  ['/cheats/pro/', FINALS_HUB],
  ['/cheats/elite', FINALS_COMPLETE],
  ['/cheats/elite/', FINALS_COMPLETE],
  ['/cheats/compare', '/forum/'],
  ['/cheats/compare/', '/forum/'],
  ['/products/fortnite-cheats', FINALS_HUB],
  ['/products/fortnite-cheats/', FINALS_HUB],
  ['/products/dota-2-cheats', FINALS_HUB],
  ['/products/dota-2-cheats/', FINALS_HUB],
  ['/faq', '/the-finals-cheats-faq/'],
  ['/faq/', '/the-finals-cheats-faq/'],
  ['/products/the-finals-cheats', '/the-finals-hacks/'],
  ['/products/the-finals-cheats/', '/the-finals-hacks/'],
  ['/products/the-finals-cheats/aimbot', '/the-finals-aimbot/'],
  ['/products/the-finals-cheats/aimbot/', '/the-finals-aimbot/'],
  ['/products/the-finals-cheats/esp-wallhack', '/the-finals-esp/'],
  ['/products/the-finals-cheats/esp-wallhack/', '/the-finals-esp/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}
