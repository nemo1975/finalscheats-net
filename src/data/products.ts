import { t } from '../i18n';
import { checkoutForSlug } from '../config/checkout';
import { HUB_PATH, PRODUCT_BASE } from '../config/site';
import type { IconName } from '../components/icons/types';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedForumSlugs: string[];
}

/** Forum threads paired with each product detail page */
export const productRelatedForumSlugs: Record<string, string[]> = {
  complete: [
    'aimbot-smoothness-and-fov-sweet-spot',
    'esp-boxes-too-bright-at-night-maps',
    'save-config-profiles-between-pcs',
    'patch-day-menu-not-opening',
    'health-bars-worth-it-on-cashout',
  ],
  aimbot: [
    'aimbot-smoothness-and-fov-sweet-spot',
    'head-vs-chest-bone-priority',
    'triggerbot-vs-full-aim-sniper',
    'first-loader-setup-windows-11',
    'patch-day-menu-not-opening',
  ],
  'esp-wallhack': [
    'esp-boxes-too-bright-at-night-maps',
    'skeleton-esp-fps-drop-1080ti',
    'health-bars-worth-it-on-cashout',
    'obs-game-capture-showing-overlay',
    'head-vs-chest-bone-priority',
    'how-long-wait-after-game-update',
  ],
};

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Check status',
    desc: 'Confirm THE FINALS cheats are online on the status banner before you buy, especially right after a game or anti-cheat patch.',
  },
  {
    num: '02',
    title: 'Pick a plan',
    desc: 'Pick weekly, monthly, or lifetime access on the checkout page. Complete includes all 29 modules; Aimbot and ESP / wallhack focus on tracking or visuals only.',
  },
  {
    num: '03',
    title: 'Pay securely',
    desc: 'The seller checkout page shows the payment methods it accepts. Your key unlocks in the portal, with free updates while the license is active.',
  },
  {
    num: '04',
    title: 'Install & play',
    desc: 'Download the loader from your portal, load a safe preset, and launch THE FINALS through Steam. Discord support is there if setup looks off.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'THE FINALS receives frequent updates. Confirm module availability on the live status panel before you purchase or launch. Overlay density and aim settings that work in Cashout may need retuning for World Tour or smaller modes after patches.';

const sharedLimitations =
  'Third-party software in THE FINALS can violate the publisher Terms of Service and lead to account action or anti-cheat enforcement. You use this software at your own risk. Compatibility and availability can change after game, anti-cheat, or Windows updates without notice.';

const finalsSystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Windows 10 or Windows 11 (64-bit).' },
  { icon: 'reqEpic', text: 'THE FINALS on PC via Steam. Apply the latest game patch before launch.' },
  { icon: 'reqCpu', text: 'Intel or AMD CPU that meets THE FINALS minimum specs.' },
  { icon: 'reqWifi', text: 'Stable internet for instant key delivery, portal access, and loader updates.' },
  { icon: 'reqSettings', text: 'Administrator rights for loader install; check live status after anti-cheat updates.' },
];

const aimbotModules = [
  'Toggle Aimbot',
  'Aim Always',
  'Bone Selection (Head, Neck, Body, Pelvis)',
  'Customizable Aim Bind',
  'Customizable Smoothness',
  'Customizable FOV',
  'Customizable Distance',
  'Target Bots',
  'Target Teams',
  'Visible Check',
  'Draw FOV Border',
  'Draw FOV Background',
] as const;

const visualModules = [
  'Player ESP',
  'Bot ESP',
  'Max Distance',
  'Health Bar',
  'Skeleton',
  'Snapline',
  'Box',
  'Name',
  'Distance',
] as const;

const miscModules = [
  'Crosshair (Enable, Style, Size, Thickness)',
  'Config System (Save, Load, Share, Delete)',
  'Menu Language (English, Chinese)',
  'FPS Limit',
  'Menu Bind',
  'Unload Bind',
  'AWS option',
  'Cloud-DMA option',
] as const;

type GalleryKey = keyof typeof galleryRaw;

const gameplay = '/images/gameplay';

const galleryRaw = {
  gpEsp: {
    src: `${gameplay}/finals-player-esp.png`,
    alt: 'THE FINALS player ESP with boxes and names in a courtyard fight',
    caption: 'Player ESP',
    captionDesc: 'Boxes and names on players during a fight.',
  },
  gpAimbot: {
    src: `${gameplay}/finals-aimbot.png`,
    alt: 'THE FINALS aimbot with an FOV circle and a detection marker',
    caption: 'Aimbot',
    captionDesc: 'FOV circle on a target during a fight.',
  },
  gpSkeleton: {
    src: `${gameplay}/finals-skeleton-esp.png`,
    alt: 'THE FINALS skeleton ESP on a player standing on a roof',
    caption: 'Skeleton ESP',
    captionDesc: 'Skeleton overlay on a player at range.',
  },
  gpDistance: {
    src: `${gameplay}/finals-distance-esp.png`,
    alt: 'THE FINALS player ESP boxes on distant players',
    caption: 'Distance',
    captionDesc: 'Player boxes on targets farther down the site.',
  },
  gpCover: {
    src: `${gameplay}/finals-cover-esp.png`,
    alt: 'THE FINALS skeleton and name tags on a player behind a tree',
    caption: 'Through cover',
    captionDesc: 'Skeleton and name tags on a player behind foliage.',
  },
  gpCashout: {
    src: `${gameplay}/finals-cover-esp.png`,
    alt: 'THE FINALS skeleton and name tags on a player behind a tree',
    caption: 'Through cover',
    captionDesc: 'Skeleton and name tags on a player behind foliage.',
  },
};

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((k) => {
    const item = galleryRaw[k];
    return {
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      captionDesc: item.captionDesc,
    };
  });
}

function slugFromHref(href: string): string {
  const segment = href.replace(PRODUCT_BASE, '').replace(/^\//, '').replace(/\/$/, '');
  return segment || 'complete';
}

const tierAbout: Record<string, ProductPage['about']> = {
  complete: [
    {
      type: 'p',
      text: 'Complete puts all 29 modules on one license: 12 aimbot options, 9 visual overlays, and 8 misc tools. That covers tracking and awareness for Cashout, World Tour, and Ranked.',
    },
    { type: 'h2', text: 'Built for arena PC matches' },
    {
      type: 'p',
      text: 'You can save configs, switch the menu between English and Chinese, and cap FPS if the overlay is heavy. Start with a low smoothness and a short ESP distance, then raise them after a Quick Cash match.',
    },
  ],
  aimbot: [
    {
      type: 'p',
      text: 'This plan is the 12 tracking modules: smoothness, FOV, bone selection, team and bot filters, and a visible check. It does not include the visual suite.',
    },
    { type: 'h2', text: 'Tune before you queue' },
    {
      type: 'p',
      text: 'The FOV border and background show the lock area on screen. Keep smoothness modest and leave the visible check on until you know how the aim behaves in Cashout.',
    },
  ],
  'esp-wallhack': [
    {
      type: 'p',
      text: 'This plan is the nine visual modules: player and bot ESP, boxes, skeletons, snaplines, health bars, names, distance, and max range. It does not move your crosshair.',
    },
    { type: 'h2', text: 'Readable overlays at range' },
    {
      type: 'p',
      text: 'On World Tour and Cashout, a shorter max distance keeps the tags usable when several teams share a site. Try boxes before skeletons in Quick Cash if your frame rate dips.',
    },
  ],
};

const tierBodies: Record<string, ProductPage['body']> = {
  complete: [
    { type: 'h2', text: 'All 29 modules included' },
    {
      type: 'p',
      text: 'Aimbot options cover toggle and hold modes, bone selection, smoothness, FOV, distance limits, bot and team targeting, visible check, and FOV drawing. Visual options add player and bot ESP with health, skeleton, snapline, box, name, and distance controls. Misc tools include crosshair styling, config save/load/share, menu binds, FPS limit, and language selection.',
    },
    { type: 'h2', text: 'Upgrade path' },
    {
      type: 'p',
      text: 'If you start on Aimbot or ESP / wallhack and want the full suite later, compare module lists on each product page and move to Complete through checkout when you are ready for every category on one key.',
    },
  ],
  aimbot: [
    { type: 'h2', text: 'Aimbot module breakdown' },
    {
      type: 'p',
      text: 'Enable toggle or always-on aim, pick head, neck, body, or pelvis bones, and bind aim to a key that fits your grip. Smoothness and FOV sliders control how aggressively the reticle moves; distance caps stop long-range snaps. Target bots or teams separately, require visible line-of-sight, and optionally draw FOV border and background for reference.',
    },
    { type: 'h2', text: 'Recommended pairing' },
    {
      type: 'p',
      text: 'Many players pair this plan with forum threads on smoothness and FOV before their first World Tour session. If you need player boxes and skeletons, compare the ESP / wallhack plan or step up to Complete.',
    },
  ],
  'esp-wallhack': [
    { type: 'h2', text: 'Visual module breakdown' },
    {
      type: 'p',
      text: 'Player ESP and bot ESP share max distance, health bar, skeleton, snapline, box, name, and distance toggles. Shorten the range when a Cashout site gets crowded, and try skeleton only if boxes are not enough to follow someone through cover.',
    },
    { type: 'h2', text: 'Layout tips' },
    {
      type: 'p',
      text: 'Snaplines help when a fight moves between floors. Boxes stay easier to read if you are recording. Config save and share are on the Complete plan, not on this visual plan.',
    },
  ],
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  complete: {
    images: slide('gpEsp', 'gpAimbot', 'gpSkeleton', 'gpDistance', 'gpCashout'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: finalsSystemRequirements,
    fullFeatures: [...aimbotModules, ...visualModules, ...miscModules],
    overview: {
      title: 'Overview',
      paragraphs: [
        'THE FINALS is a destruction-heavy arena shooter. Cashout, World Tour, Quick Cash, and Ranked are the modes this site covers. Complete adds the aimbot list and the ESP overlays so you can see a push instead of guessing who is behind the next wall.',
        'The count is 29 modules: 12 aimbot options, 9 visual overlays, and 8 misc tools (config save/load/share, crosshair, menu binds, FPS limit, menu language, and the AWS and Cloud-DMA options). The key shows up in the portal, and updates during that key are free.',
        'Always re-check live status before launch, especially after a THE FINALS or anti-cheat update.',
      ],
    },
  },
  aimbot: {
    images: slide('gpAimbot', 'gpCashout', 'gpEsp'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: finalsSystemRequirements,
    fullFeatures: [...aimbotModules],
    overview: {
      title: 'What the aimbot plan actually includes',
      paragraphs: [
        'Smoothness, FOV, bone selection, a visible check, and team or bot filters. Smoothness is the control that slows the pull. A higher value is closer to a nudge than a snap.',
        'Draw the FOV if you want to see the lock area, and cap distance so it does not reach across the whole site. Boxes and skeletons are on the ESP plan, or on Complete if you want both.',
      ],
    },
  },
  'esp-wallhack': {
    images: slide('gpEsp', 'gpSkeleton', 'gpCover'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: finalsSystemRequirements,
    fullFeatures: [...visualModules],
    overview: {
      title: 'What the ESP plan actually draws',
      paragraphs: [
        'Player ESP, bot ESP, health bars, skeletons, snaplines, boxes, names, distance, and a max range. Wallhack on this page means those overlays draw through cover. It does not aim for you.',
        'Shorten the max distance before a Cashout if the tags pile up. The gallery shows the box and skeleton layouts that are in this plan.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    if (!content) {
      throw new Error(`Missing product content for cheat slug "${slug}"`);
    }
    const displayName = cheat.title;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedForumSlugs: productRelatedForumSlugs[slug] ?? [],
    };
  });
}

export const productPages: ProductPage[] = buildTierPages();

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides = slide('gpEsp', 'gpAimbot', 'gpSkeleton', 'gpDistance', 'gpCashout');

export function getProductFeatureGroups(slug: string): { heading: string; features: readonly string[] }[] {
  if (slug === 'aimbot') {
    return [{ heading: 'Aimbot', features: aimbotModules }];
  }
  if (slug === 'esp-wallhack') {
    return [{ heading: 'ESP / Visuals', features: visualModules }];
  }
  return [
    { heading: 'Aimbot', features: aimbotModules },
    { heading: 'ESP / Visuals', features: visualModules },
    { heading: 'Additional options', features: miscModules },
  ];
}

export const productHub = {
  path: HUB_PATH,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'Compare the full suite, the aimbot plan, and the ESP plan before you check out.',
  buyUrl: checkoutForSlug('complete'),
};
