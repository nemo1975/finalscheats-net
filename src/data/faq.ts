import type { IconName } from '../components/icons/types';
import { normalizeInternalPath, productPath, ROUTES } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const completeTier = (label: string) => link(label, productPath('complete'));
const aimbotTier = (label: string) => link(label, productPath('aimbot'));
const espTier = (label: string) => link(label, productPath('esp-wallhack'));
const productsIndex = (label: string) => link(label, ROUTES.products);
const faqIndex = (label: string) => link(label, ROUTES.faq);
const forumHub = (label: string) => link(label, ROUTES.forum);

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'status',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I check if THE FINALS cheats are online?',
    a: a(
      'Use the live status banner on finalcheats.net and the Discord #status channel. Always confirm after a THE FINALS client patch or anti-cheat update before you launch.',
    ),
  },
  {
    id: 'after-buy',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'What happens after I buy?',
    a: a(
      'Checkout opens the portal with the loader and the setup notes. Follow those steps before you open THE FINALS on Steam.',
    ),
  },
  {
    id: 'ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can I get banned using THE FINALS cheats?',
    a: a(
      'Yes. Third-party software can break the publisher rules, and anti-cheat or player reports can lead to account action. Read the live status and decide before you use it.',
    ),
  },
  {
    id: 'platforms',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Which platforms are supported?',
    a: a(
      'THE FINALS on Windows 10 or Windows 11 64-bit via Steam only. Console, macOS, and Linux are not supported.',
    ),
  },
  {
    id: 'license-move',
    topic: 'setup',
    icon: 'faqLicenseMove',
    q: 'Can I move my license to a new PC?',
    a: a(
      'Yes. Start an HWID reset from the portal, or ask on Discord with your order email. How often you can move a key depends on the plan and on recent resets.',
    ),
  },
  {
    id: 'products-page',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where are THE FINALS cheat plans listed?',
    a: `${productsIndex('THE FINALS product hub')} lists ${completeTier('Complete cheat suite')}, ${aimbotTier('Aimbot-only tier')}, and ${espTier('ESP wallhack tier')} with module breakdowns and secure checkout links.`,
  },
  {
    id: 'what-is-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What is THE FINALS ESP and wallhack?',
    a: `Player ESP draws boxes, health, skeletons, names, and distance through cover. ${espTier('The ESP plan')} is that visual list. ${completeTier('Complete')} adds the aimbot modules and the misc tools on the same key.`,
    scopes: ['esp-wallhack', 'complete'],
  },
  {
    id: 'esp-vs-scripts',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What is the difference between ESP wallhack and aimbot?',
    a: `ESP and wallhack are overlays. They do not move your crosshair. Aimbot on the ${aimbotTier('aimbot plan')} and on ${completeTier('Complete')} is the smoothness, FOV, and bone list. The ${espTier('ESP plan')} stays visual only.`,
  },
  {
    id: 'which-tier-esp',
    topic: 'plans',
    icon: 'faqWhichTierEsp',
    q: 'Which plan do I need for ESP wallhack only?',
    a: `${espTier('The ESP plan')} includes player and bot ESP, boxes, skeletons, snaplines, health bars, names, distance, and max range. It has no aimbot. ${completeTier('Complete')} adds the twelve aimbot modules plus config and crosshair tools.`,
    scopes: ['esp-wallhack'],
  },
  {
    id: 'which-tier-scripts',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Which plan includes aimbot?',
    a: `${aimbotTier('Aimbot plan page')} ships every aimbot module: smoothness, FOV, bone selection, visible check, team and bot filters, and FOV drawing. ${completeTier('Complete suite')} includes the same aimbot stack plus the full ESP suite. ${espTier('ESP wallhack modules page')} has no aimbot.`,
    scopes: ['aimbot'],
  },
  {
    id: 'rank-plans',
    topic: 'plans',
    icon: 'faqRankTiers',
    q: 'How do Complete, Aimbot, and ESP / wallhack compare?',
    a: `Overlays only: ${espTier('ESP plan')}. Tracking without the visual list: ${aimbotTier('aimbot plan')}. All 29 modules: ${completeTier('Complete')}. The module tables on each product page are the full list, and the ${faqIndex('FAQ')} collects the short answers.`,
  },
  {
    id: 'stream-proof',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Can OBS or Discord capture my overlay?',
    a: a(
      'The module list does not include a capture-hide switch. Record a local clip before you stream or share your desktop. If boxes show up in the recording, viewers can see them too.',
    ),
  },
  {
    id: 'live-status',
    topic: 'safety',
    icon: 'faqEacUpdate',
    q: 'What does the live status banner mean?',
    a: a(
      'The banner is the current build against recent THE FINALS and anti-cheat patches. It is not a promise that the next patch will be fine. Do not launch while it says updating, testing, or offline.',
    ),
  },
  {
    id: 'esp-safer',
    topic: 'safety',
    icon: 'faqEspSafer',
    q: 'Is ESP wallhack lower profile than aimbot?',
    a: a(
      'ESP can look quieter in spectator replay than obvious snap aim, but it is still third-party software. anti-cheat does not ignore overlays because you left aimbot disabled.',
    ),
  },
  {
    id: 'external-loader',
    topic: 'products',
    icon: 'faqExternalLoader',
    q: 'Does the loader install into my THE FINALS game folder?',
    a: `The loader runs outside the Steam game folder. Configs are saved from the menu (save, load, share, delete). Anti-cheat risk still applies. Specs are on the ${productsIndex('plan pages')}.`,
  },
  {
    id: 'compare-plans',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'Where do I compare plans side by side?',
    a: `Each product page has the module list. The ${faqIndex('FAQ')} collects setup, safety, and plan answers. The ${forumHub('forum')} is where people talk about Cashout and Ranked settings.`,
  },
  {
    id: 'who-esp',
    topic: 'plans',
    icon: 'faqWhoLite',
    q: 'Who should buy ESP / wallhack?',
    a: `People who want boxes, skeletons, health, and distance in Cashout or World Tour, and do not want aimbot. If you want the aim modules, use ${aimbotTier('the aimbot plan')} or ${completeTier('Complete')}.`,
    scopes: ['esp-wallhack'],
  },
  {
    id: 'who-aimbot',
    topic: 'plans',
    icon: 'faqWhoPro',
    q: 'Who should buy Aimbot?',
    a: `PC players who want smooth tracking, FOV limits, bone priority, and visible checks without paying for the full visual suite. Pair with ${espTier('ESP overlays')} or upgrade to ${completeTier('Complete upgrade')} when you want every module.`,
    scopes: ['aimbot'],
  },
  {
    id: 'who-complete',
    topic: 'plans',
    icon: 'faqWhoElite',
    q: 'Who should buy Complete?',
    a: `People who want aimbot, ESP, the crosshair tools, and config save/load on one key for Cashout, World Tour, Quick Cash, and Ranked.`,
    scopes: ['complete'],
  },
  {
    id: 'patch-update',
    topic: 'safety',
    icon: 'faqEacUpdate',
    q: 'What should I do after an anti-cheat or THE FINALS update?',
    a: a(
      'Check finalcheats.net status and Discord #status. Wait until the banner shows online, then reload portal presets instead of reusing old smoothness or ESP range values from before the patch.',
    ),
  },
  {
    id: 'discord-help',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'How do I get install help?',
    a: a(
      'Open Discord after purchase with your order email, Windows version, and whether you use Steam. Staff walk through loader setup and conservative presets live.',
    ),
  },
  {
    id: 'modes-ranked',
    topic: 'plans',
    icon: 'faqZoomRanked',
    q: 'Do plans work in Cashout, World Tour, and Ranked?',
    a: `The modules are the same list in those modes. There is no separate locked preset per mode. Save your own config after you try max distance and smoothness in Quick Cash, before you queue Ranked. Plans: ${completeTier('Complete')}, ${aimbotTier('aimbot')}, ${espTier('ESP')}.`,
  },
  {
    id: 'overlay-context',
    topic: 'esp',
    icon: 'faqZoomHack',
    q: 'Which plan includes crosshair tools?',
    a: `${completeTier('Complete suite')} bundles the full cheat suite including crosshair and config tools with ESP. ${espTier('ESP overlays only')} focuses on world overlays; see each product page for the current module list.`,
    scopes: ['complete'],
  },
  {
    id: 'aimbot-modules',
    topic: 'scripts',
    icon: 'faqAutoFarm',
    q: 'Which aimbot options ship on the Aimbot plan?',
    a: `Toggle and always-on aim, head, neck, body, or pelvis, smoothness, FOV, distance, bot and team filters, a visible check, and FOV border drawing. That list is on the ${aimbotTier('aimbot page')} and inside ${completeTier('Complete')}.`,
    scopes: ['aimbot', 'complete'],
  },
  {
    id: 'private-cheats',
    topic: 'safety',
    icon: 'faqPrivateCheats',
    q: 'What are private THE FINALS cheats?',
    a: a(
      'Keys are per person and the build comes from the portal, not a public zip. The plans are ESP, aimbot, or Complete, for THE FINALS on Windows.',
    ),
  },
  {
    id: 'checkout-portal',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'Where do I download the loader?',
    a: a(
      'Only from the portal after checkout. Do not use a loader link from a Discord DM or a comment. The portal is also where the HWID reset lives.',
    ),
  },
  {
    id: 'forum-guides',
    topic: 'products',
    icon: 'faqMore',
    q: 'Where are setup and mode guides?',
    a: `${forumHub('Forum guides')} hosts patch-day notes, OBS capture threads, and Cashout tuning tips. Product pages remain authoritative for checkout and module lists.`,
  },
  {
    id: 'upgrade-path',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'Can I upgrade from Aimbot or ESP to Complete?',
    a: `Compare module lists on ${productsIndex('plan comparison hub')}, then move to ${completeTier('Complete checkout')} through checkout when you want every aimbot, visual, and misc tool on one license.`,
  },
  {
    id: 'faq-more',
    topic: 'all',
    icon: 'faqMore',
    q: 'Where is the full FAQ?',
    a: `Landing pages show quick answers; the ${faqIndex('full FAQ list')} lists every topic. For long-form threads on smoothness, ESP layouts, and stream capture, visit the ${forumHub('community discussions')}.`,
  },
];

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    ['status', 'after-buy', 'ban-risk', 'platforms', 'license-move', 'products-page'].includes(f.id),
  );
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== 'all');
}

/** Shared FAQ block copy + filters (home, /faq/, products). */
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'FAQ: THE FINALS cheats',
  subtitle: 'Filter by plans, ESP wallhack, aimbot, products, setup, and safety.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'scripts',
  'safety',
  'products',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'Cheat FAQ',
  title: 'THE FINALS questions',
  subtitle: 'Short answers on aimbot, ESP, risk, and setup. The full FAQ has the rest.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ['setup', 'safety', 'plans', 'esp', 'scripts'].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ['rank-plans', 'compare-plans', 'live-status', 'patch-update'].includes(f.id),
  );

  const combined =
    kind === 'tier'
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];

  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export const compareRows = [
  {
    feature: 'Player & bot ESP (box, name, distance)',
    icon: 'comparePlayerEsp' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': true,
  },
  {
    feature: 'Skeleton & snapline overlays',
    icon: 'compareRadarHack' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': true,
  },
  {
    feature: 'Health bar & max distance',
    icon: 'compareWardLocator' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': true,
  },
  {
    feature: 'Portal delivery while the key is active',
    icon: 'compareStreamproof' as const,
    complete: true,
    aimbot: true,
    'esp-wallhack': true,
  },
  {
    feature: 'Toggle aimbot & aim bind',
    icon: 'compareAutoCombo' as const,
    complete: true,
    aimbot: true,
    'esp-wallhack': false,
  },
  {
    feature: 'Smoothness, FOV & bone priority',
    icon: 'compareSmoothAim' as const,
    complete: true,
    aimbot: true,
    'esp-wallhack': false,
  },
  {
    feature: 'Visible check & team / bot filters',
    icon: 'compareTargetSelector' as const,
    complete: true,
    aimbot: true,
    'esp-wallhack': false,
  },
  {
    feature: 'FOV border & background drawing',
    icon: 'compareAbilityRadius' as const,
    complete: true,
    aimbot: true,
    'esp-wallhack': false,
  },
  {
    feature: 'Crosshair styling',
    icon: 'compareHotkeyMacros' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': false,
  },
  {
    feature: 'Config save, load & share',
    icon: 'compareCloudBackup' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': false,
  },
  {
    feature: 'Menu language & FPS limit',
    icon: 'comparePriorityPatch' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': false,
  },
  {
    feature: 'Full 29-module suite',
    icon: 'compareFullMapHack' as const,
    complete: true,
    aimbot: false,
    'esp-wallhack': false,
  },
];
