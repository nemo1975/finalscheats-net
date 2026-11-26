import { AIMBOT_PATH, ESP_PATH, FAQ_PATH, FEATURES_PATH, HUB_PATH, PRODUCT_BASE } from '../config/site';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** Former /cheats/* URLs → current routes (301 targets match astro.config + middleware). */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': HUB_PATH,
  '/cheats/': HUB_PATH,
  '/cheats/lite': HUB_PATH,
  '/cheats/lite/': HUB_PATH,
  '/cheats/pro': HUB_PATH,
  '/cheats/pro/': HUB_PATH,
  '/cheats/elite': `${PRODUCT_BASE}complete/`,
  '/cheats/elite/': `${PRODUCT_BASE}complete/`,
  '/cheats/compare': '/forum/',
  '/cheats/compare/': '/forum/',
  '/blog': '/forum/',
  '/blog/': '/forum/',
  '/contact': '/support/',
  '/contact/': '/support/',
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: '/',
  blog: '/blog/',
  forum: '/forum/',
  reviews: '/reviews/',
  products: HUB_PATH,
  productsComplete: `${PRODUCT_BASE}complete/`,
  aimbot: AIMBOT_PATH,
  esp: ESP_PATH,
  features: FEATURES_PATH,
  faq: FAQ_PATH,
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

const PRODUCT_PATHS: Record<string, string> = {
  complete: `${PRODUCT_BASE}complete/`,
  aimbot: AIMBOT_PATH,
  'esp-wallhack': ESP_PATH,
};

export function productPath(slug: string): string {
  return PRODUCT_PATHS[slug] ?? `${PRODUCT_BASE}${slug}/`;
}

/** @deprecated Use productPath — cheat tier pages live under products. */
export function cheatPath(slug: string): string {
  return productPath(slug);
}
