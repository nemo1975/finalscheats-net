export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'The Finals Cheats & Hacks for PC | Aimbot & ESP',
    description:
      'The Finals cheats for PC with aimbot, ESP, and wallhack. Compare The Finals hacks, check compatibility, and review plans before checkout.',
  },
  '/the-finals-hacks/': {
    title: 'The Finals Hacks for PC | Cheat Plans',
    description:
      'The Finals hacks for PC: compare the full suite, aimbot, and ESP plans. See what each The Finals cheat includes before you check out.',
  },
  '/the-finals-aimbot/': {
    title: 'The Finals Aimbot for PC | Soft Aim & FOV',
    description:
      'The Finals aimbot for PC uses smoothness as soft aim, plus FOV limits and bone selection. Pair this aimbot hack with ESP or the full suite.',
  },
  '/the-finals-esp/': {
    title: 'The Finals ESP for PC | Player ESP & Wallhack',
    description:
      'The Finals ESP for PC shows player ESP and enemy ESP through cover, with wallhack boxes, skeletons, health, and distance for Cashout.',
  },
  '/the-finals-cheat-features/': {
    title: 'The Finals Cheat Features | Menu & Modules',
    description:
      'The Finals cheat features for PC cover aimbot, ESP, wallhack, crosshair tools, and the cheat menu. See what the cheat software includes.',
  },
  '/the-finals-cheats-faq/': {
    title: 'The Finals Cheats FAQ | PC Setup & Plans',
    description:
      'The Finals cheats FAQ covers Windows setup, aimbot and ESP plans, the portal download, and what to check after a game patch.',
  },
  '/products/the-finals-cheats/complete/': {
    title: 'The Finals Complete Suite | All PC Modules',
    description:
      'The complete Finals package for PC combines aimbot, ESP, crosshair tools, and cloud configs on one license. Review the module list before checkout.',
  },
  '/products/cloud-dma/': {
    title: 'Cloud DMA for THE FINALS | PC Add-on',
    description:
      'Cloud DMA is an optional add-on tied to the Cloud-DMA menu option. It checks out separately from the main THE FINALS license.',
  },
  '/products/hwid-spoofer/': {
    title: 'HWID Spoofer for PC | Hardware Change',
    description:
      'HWID Spoofer is a standalone utility for a hardware change when you move PCs or rebuild Windows. It is separate from the THE FINALS plans.',
  },
  '/blog/': {
    title: 'THE FINALS Cheats Blog | Aimbot, ESP & Setup Guides',
    description:
      'THE FINALS cheats blog with aimbot guides, ESP wallhack tips, plan comparisons, and loader setup for PC players before checkout.',
  },
  '/reviews/': {
    title: 'THE FINALS Cheats Reviews | 127+ PC Player Ratings',
    description:
      'Read THE FINALS cheats reviews from PC players: aimbot tuning, ESP clarity, loader setup, and notes on patch-day downtime.',
  },
  '/forum/': {
    title: 'THE FINALS Cheats Forum | Setup, Aimbot & ESP Talk',
    description:
      'THE FINALS cheats forum for aimbot settings, ESP layout tips, loader setup and patch-day questions from real PC players.',
  },
  '/terms/': {
    title: 'Terms | THE FINALS Cheats License & Refunds',
    description:
      'Terms for buying THE FINALS cheats on finalcheats.net: license use, delivery, refunds, and account risk on PC.',
  },
  '/privacy/': {
    title: 'Privacy – cookies and contact data when you browse',
    description:
      'Privacy: How finalcheats.net uses analytics, cookies and contact data when you browse THE FINALS cheat pages on this site.',
  },
  '/about/': {
    title: 'THE FINALS – forums and checkout paths for PC players',
    description:
      'About this THE FINALS resource: aimbot and ESP module guides, forum threads, checkout paths, plan comparisons, and FAQs for PC players on Windows.',
  },
  '/support/': {
    title: 'THE FINALS Cheats Support | Loader & Checkout Help',
    description:
      'Support for THE FINALS cheats: loader setup, HWID resets, billing help, ticket checklist, and FAQs. Email and Discord help for PC players after.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}