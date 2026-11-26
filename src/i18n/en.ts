import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { DISCORD_URL, FAQ_PATH, HUB_PATH, PRODUCT_BASE } from '../config/site';

const productBase = PRODUCT_BASE;

export const en: Translations = {
  site: {
    name: 'THE FINALS Cheats',
    domain: 'finalcheats.net',
    title: 'The Finals Cheats & Hacks for PC | Aimbot & ESP',
    description:
      'The Finals cheats for PC with aimbot, ESP, and wallhack. Compare The Finals hacks, check compatibility, and review plans before checkout.',
    discord: DISCORD_URL,
  },
  nav: [
    { href: '/', label: 'Home', mobileLabel: 'Return to homepage' },
    { href: HUB_PATH, label: 'Hack plans', mobileLabel: 'View hack plans' },
    { href: '/blog/', label: 'Guides', mobileLabel: 'Read setup guides' },
    { href: '/forum/', label: 'Discussions', mobileLabel: 'Join player discussions' },
    { href: '/reviews/', label: 'Ratings', mobileLabel: 'See player ratings' },
    { href: FAQ_PATH, label: 'Q&A', mobileLabel: 'Open pre-purchase Q&A' },
  ],
  hero: {
    status: 'THE FINALS online',
    eyebrow: 'PC tools for arena combat',
    titleLine1: 'The Finals Cheats – Advanced Aimbot & ESP for PC',
    titleLine2: '',
    subtitle:
      'PC plans for Cashout, World Tour, Quick Cash, and Ranked. Aimbot, player ESP, and wallhack, with the modules written out on each plan.',
    ctaPrimary: 'Compare hack plans',
    ctaDiscord: 'Join Discord',
    modesLabel: 'Modes',
    modes: ['Cashout', 'World Tour', 'Quick Cash', 'Ranked'],
    metrics: [
      { label: 'Player feedback', strong: '127+ reviews' },
      { label: 'Patch speed', strong: '<24h' },
      { label: 'Support', strong: '24/7' },
      { label: 'Modules', strong: '29' },
    ],
  },
  features: {
    eyebrow: 'Feature set',
    title: 'THE FINALS hack modules',
    subtitle:
      'Aimbot, player overlays, health readouts, and the menu tools that ship with them.',
    items: [
      {
        title: 'THE FINALS Aimbot',
        subtitle: 'Smoothness, FOV, bones',
        desc: 'Toggle or always-on aim. Smoothness, FOV, and distance are sliders. Bones are head, neck, body, or pelvis.',
        bullets: [
          'Smoothness, FOV, and distance',
          'Bones: head, neck, body, pelvis',
          'Visible check, plus bot and team filters',
          'Optional FOV border and background',
        ],
        tags: ['aimbot', 'THE FINALS cheats', 'smoothness'],
        bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'ESP / Wallhack',
        subtitle: 'Players through cover',
        desc: 'Boxes, skeletons, names, and snaplines on players and bots. Wallhack means those same overlays draw through cover.',
        bullets: [
          'Player ESP and bot ESP',
          'Boxes, skeletons, snaplines, and names',
          'Max distance so the screen stays readable',
        ],
        tags: ['THE FINALS wallhack', 'esp', 'player boxes'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-2',
      },
      {
        title: 'Health and distance',
        subtitle: 'Readable fight info',
        desc: 'Health bars and distance readouts on player ESP so you can judge a fight through cover.',
        bullets: [
          'Health bars on player ESP',
          'Distance readouts',
          'Pairs with boxes and skeletons',
        ],
        tags: ['health bar', 'distance', 'player esp'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-2',
      },
      {
        title: 'Crosshair tools',
        subtitle: 'Style, size, thickness',
        desc: 'Tune crosshair style, size, and thickness, and keep menu and unload binds ready between rounds.',
        bullets: ['Crosshair style, size, and thickness', 'Menu and unload binds', 'Pairs with aimbot and ESP'],
        tags: ['crosshair', 'menu binds', 'fps limit'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-3',
      },
      {
        title: 'Config system',
        subtitle: 'Cloud presets',
        desc: 'Save, load, share, and delete configs in the menu. Useful if you want one setup for Cashout and another for Ranked.',
        bullets: [
          'Save, load, share, and delete',
          'Keep more than one config',
          'Menu language: English or Chinese',
        ],
        tags: ['cloud config', 'presets', 'THE FINALS cheats'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-3',
      },
      {
        title: 'Before you record',
        subtitle: 'Check the clip first',
        desc: 'There is no capture-hide switch in the module list. Record a short clip before you go live, in case boxes show up on the feed.',
        bullets: [
          'Test Game Capture before you stream',
          'Turn a module off if it appears on the clip',
          'Other players talk about this in the forum',
        ],
        tags: ['recording', 'OBS', 'test clip'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-4',
      },
      {
        title: 'Saved configs',
        subtitle: 'Cashout and Ranked',
        desc: 'The menu does not ship locked mode presets. Save what you like, then load it when you move from Quick Cash to Ranked.',
        bullets: [
          'One config for Cashout',
          'Another for Ranked if you want it',
          'Load them from the config menu',
        ],
        tags: ['Cashout', 'World Tour', 'Ranked'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-4',
      },
      {
        title: 'Loader updates',
        subtitle: 'After game patches',
        desc: 'After a game or anti-cheat patch, read the site banner and Discord #status. Download the portal build only when it says online.',
        bullets: [
          'Portal downloads for current builds',
          'Discord #status for patch windows',
          'Config library stays versioned',
        ],
        tags: ['patch updates', 'loader', 'status'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-5',
      },
      {
        title: 'Support channel',
        subtitle: 'Setup help',
        desc: 'Discord and email cover loader steps, license moves, and checkout questions when the portal notes are not enough.',
        bullets: ['24/7 Discord coverage', 'Ticket templates on Support', 'FAQ for common errors'],
        tags: ['24/7 support', 'discord', 'setup'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-5',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'THE FINALS cheats with fast updates',
    subtitle:
      'Patch days stall a lot of loaders. Status goes on the site and Discord, aim defaults stay modest, and setup questions get answered there.',
    usLabel: 'THE FINALS Cheats',
    otherLabel: 'Typical shop',
    rows: [
      {
        title: 'Loader updates after patches',
        desc: 'When a patch breaks the current loader, the next build is posted with the status banner. Check Discord #status before you queue.',
        descAlt:
          'After a THE FINALS or anti-cheat patch, wait for the status banner before you launch. The portal has the build that matches that notice.',
      },
      {
        title: 'Readable aimbot defaults',
        desc: 'Smoothness, FOV, and bone priority start conservative for Cashout and World Tour. Tighten them when you are comfortable.',
        descAlt:
          'Out of the box, aimbot smoothness, FOV, and bone priority stay modest on Cashout and World Tour so you can raise them once you are used to the menu.',
      },
      {
        title: 'Discord support',
        desc: 'People answer loader setup, menu questions, and license moves. Coverage is posted as 24/7.',
      },
      {
        title: 'External loader',
        desc: 'The loader stays outside the Steam game folder. Record a test clip before you stream, because overlays can still show up.',
      },
      {
        title: 'Cloud configs',
        desc: 'Save, load, and share configs from the menu, including separate Cashout and Ranked setups.',
      },
      {
        title: 'License moves',
        desc: 'Hardware resets and PC changes go through Discord or the portal instead of locking you to one machine forever.',
        descAlt:
          'New PC or a fresh Windows install? The HWID reset is in the portal, or you can ask on Discord. You are not locked to one machine.',
      },
    ],
    metrics: [
      {
        value: 'Live',
        title: 'Status banner',
        desc: 'Check it on the homepage after every THE FINALS patch before you launch.',
      },
      {
        value: '24/7',
        title: 'Support',
        desc: 'Discord help for setup, configs, and checkout questions.',
      },
      {
        value: '127+',
        title: 'Reviews',
        desc: 'Written feedback from PC players using aimbot and ESP on finalcheats.net.',
      },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'Get running in',
    titleHighlight: 'three steps',
    intro:
      'Pick a plan, download the loader from your portal, load a mode preset, then launch THE FINALS through Steam. Discord help is there if something looks off.',
    ctaPrimary: 'Open product hub',
    ctaSecondary: 'THE FINALS setup FAQ',
    ctaPrimaryHref: HUB_PATH,
    ctaSecondaryHref: FAQ_PATH,
    steps: [
      {
        step: 'Step 1',
        title: 'Choose a plan and download',
        desc: 'Finish checkout, open the portal, and download the latest Windows loader.',
      },
      {
        step: 'Step 2',
        title: 'Load a preset',
        desc: 'Run the loader, pick Cashout or Ranked defaults, and tune aimbot and ESP to taste.',
      },
      {
        step: 'Step 3',
        title: 'Check status and play',
        desc: 'Confirm the status banner is online, launch THE FINALS on Steam, and use your saved config.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Platform',
    title: 'Windows PC',
    subtitle: 'Check the status banner after THE FINALS updates before you launch.',
    items: [
      'Windows 10 & 11',
      'Steam',
      'THE FINALS client',
      'Auto updater',
      'Config cloud sync',
      'Discord support',
      'License reset',
      'External loader',
    ],
  },
  cheats: {
    eyebrow: 'Plans',
    title: 'THE FINALS hack tiers',
    subtitle:
      'Complete, aimbot only, or ESP and wallhack. Pick the set of modules you actually want.',
    viewAll: 'Compare all plans',
    explore: 'Explore',
    items: [
      {
        badge: 'Most popular',
        tier: 'Full suite',
        name: 'Complete',
        title: 'Complete THE FINALS Cheats',
        desc: 'All 29 modules on one key: aimbot, player and bot ESP, health and distance, crosshair tools, and config save/load.',
        features: ['Aimbot controls', 'Player and bot ESP', 'Health and distance', 'Crosshair tools', 'Config save and share', 'Menu and FPS options'],
        more: 23,
        href: `${productBase}complete/`,
        variant: 'popular',
      },
      {
        badge: 'Combat focus',
        tier: 'Aim',
        name: 'Aimbot',
        title: 'THE FINALS Aimbot',
        desc: 'The 12 aimbot modules: smoothness, FOV, bone selection, visible check, and bot or team filters. No ESP on this plan.',
        features: ['Smoothness and FOV', 'Bone selection', 'Visible check', 'Bot and team filters'],
        more: 8,
        href: `${productBase}aimbot/`,
        variant: 'essential',
      },
      {
        badge: 'Awareness',
        tier: 'Vision',
        name: 'ESP & Wallhack',
        title: 'THE FINALS ESP & Wallhack',
        desc: 'The nine visual modules: player and bot ESP, boxes, skeletons, snaplines, health, names, and distance. No aimbot on this plan.',
        features: ['Player and bot ESP', 'Boxes and skeletons', 'Health and distance', 'Snaplines and names'],
        more: 5,
        href: `${productBase}esp-wallhack/`,
        variant: 'essential',
      },
    ],
  },
  products: {
    eyebrow: 'Shop',
    title: 'THE FINALS hack products',
    subtitle: 'Complete, Cloud DMA, or the HWID spoofer. Key length is chosen on the checkout page.',
    viewAll: 'View all plans',
    get: 'View plan',
    explore: 'Explore',
    items: [
      {
        badge: 'Most popular',
        category: 'Full suite',
        title: 'Complete',
        subtitle: 'Aimbot, ESP, health, configs',
        desc: 'Aimbot, wallhack, health and distance, and the config menu, on one key.',
        features: ['Full aimbot list', 'ESP / wallhack', 'Health and distance', 'Crosshair tools', 'Config save and share'],
        more: 24,
        href: `${productBase}complete/`,
      },
      {
        badge: 'Combat',
        category: 'Aimbot',
        title: 'Aimbot',
        subtitle: 'Tracking only',
        desc: 'Smoothness, FOV, and bone selection for arena fights. Visual overlays are on the ESP plan.',
        features: ['Smooth aimbot', 'FOV and bones', 'Visible check', 'Bot and team filters'],
        more: 8,
        href: `${productBase}aimbot/`,
      },
      {
        badge: 'Vision',
        category: 'ESP',
        title: 'ESP & Wallhack',
        subtitle: 'Player awareness',
        desc: 'Player wallhack, health bars, and distance for reading pushes in Cashout, World Tour, Quick Cash, and Ranked.',
        features: ['Player ESP', 'Health and distance', 'Boxes and skeletons', 'Snaplines and names'],
        more: 5,
        href: `${productBase}esp-wallhack/`,
      },
    ],
  },
  forumHome: {
    eyebrow: 'Community',
    title: 'THE FINALS forums',
    subtitle: 'Config shares, patch-day notes, and mode tips from players running aimbot and ESP on PC.',
    viewAll: 'Browse forums',
  },
  reviews: {
    totalLabel: '127+ reviews',
  },
  toolkit: {
    eyebrow: 'Menu layout',
    title: 'THE FINALS cheat menu, organized',
    subtitle: 'The menu is grouped so you can change aimbot and ESP without hunting through every toggle.',
    items: [
      { num: '01', label: 'Aimbot', title: 'Tracking controls', desc: 'Smoothness, FOV, distance, and bone selection in the aimbot list.' },
      { num: '02', label: 'ESP', title: 'Overlays you can trim', desc: 'Boxes, skeletons, names, snaplines, health, and a max distance.' },
      { num: '03', label: 'Health', title: 'Health and distance', desc: 'Health bars and distance readouts on player ESP.' },
      { num: '04', label: 'Crosshair', title: 'Crosshair and binds', desc: 'Style, size, and thickness, plus menu and unload binds.' },
      { num: '05', label: 'Filters', title: 'Who the aimbot looks at', desc: 'Target bots, target teams, and a visible check so locks need line of sight.' },
      { num: '06', label: 'Configs', title: 'Save more than one setup', desc: 'Save, load, share, and delete configs. Keep a Cashout setup and a Ranked setup if you want both.' },
    ],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 steps',
    titleBefore: 'From plan to',
    titleHighlight: 'in-game tools.',
    subtitle: 'Choose a tier, download the loader, enable modules, and save configs for your next THE FINALS session.',
    ctaLabel: 'View plans',
    ctaHref: HUB_PATH,
    ctaSecondary: 'Setup FAQ',
    ctaSecondaryHref: FAQ_PATH,
    items: [
      {
        num: '01',
        phase: 'Before purchase',
        title: 'Check status',
        desc: 'Read the live banner on finalcheats.net before you buy or launch.',
      },
      {
        num: '02',
        phase: 'Checkout',
        title: 'Pick a tier',
        desc: 'Choose Complete, Aimbot, or ESP & Wallhack based on the modules you need.',
      },
      {
        num: '03',
        phase: 'Loader',
        title: 'Launch and configure',
        desc: 'Download from the portal, turn modules on, and try them in Quick Cash before Ranked.',
      },
      {
        num: '04',
        phase: 'In-game',
        title: 'Save your config',
        desc: 'When the settings feel right, save them. You can keep a Cashout config and a Ranked config.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Quick tips',
    items: [
      { num: '01', title: 'After patches', desc: 'Check Discord and the portal status before you queue ranked or event modes after a THE FINALS update.' },
      { num: '02', title: 'Start slow', desc: 'Use default aimbot smoothness and ESP range first, then raise them if you need more aggression.' },
      { num: '03', title: 'Discord help', desc: 'Stuck on the loader or configs? Ask in Discord and staff will walk you through it.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'THE FINALS cheats support – loader, checkout & help',
    subtitle: 'Loader, checkout, and account help for PC players.',
    channels: [
      {
        icon: 'users',
        title: 'Before you buy',
        desc: 'Ask about tiers and what each plan includes.',
        linkLabel: 'Start checkout',
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        icon: 'headphones',
        title: 'Email support',
        desc: 'Loader errors, license moves, and account issues.',
        linkLabel: 'support@finalcheats.net',
        href: 'mailto:support@finalcheats.net',
      },
      {
        icon: 'navFaq',
        title: 'FAQ',
        desc: 'Compatibility, risk, and setup answers.',
        linkLabel: 'View FAQ',
        href: FAQ_PATH,
      },
      {
        icon: 'clock',
        title: 'Discord',
        desc: 'Support online 24/7.',
        linkLabel: 'Contact page',
        href: '/support/',
      },
    ],
    ticketTitle: 'Include in your ticket',
    ticketItems: [
      { title: 'Order email', desc: 'The email you used at checkout on finalcheats.net.' },
      { title: 'Platform', desc: 'Windows 10 or 11, Steam, and your THE FINALS build.' },
      { title: 'Error detail', desc: 'Screenshot or exact text from the loader or game client.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'THE FINALS cheats FAQ',
    subtitle: 'Compatibility, risk, plans, and setup. Short answers before you pay.',
    items: [
      {
        num: '01',
        q: 'Where do I check if THE FINALS cheats are online?',
        a: 'The live status banner is on finalcheats.net and in the Discord #status channel. Always check after a THE FINALS or anti-cheat update.',
      },
      {
        num: '02',
        q: 'What happens after I buy?',
        a: 'Your portal unlocks the loader, setup guide, and config library via our secure checkout. Follow the guide before launching THE FINALS.',
      },
      {
        num: '03',
        q: 'Can I get banned using third-party THE FINALS cheats?',
        a: 'Yes. Any modification can get an account acted on. Anti-cheat and reports both change over time. Read the current status and decide before you use it.',
      },
      {
        num: '04',
        q: 'Which platforms are supported?',
        a: 'THE FINALS on Windows 10/11 64-bit through Steam only. Console and macOS are not supported.',
      },
      {
        num: '05',
        q: 'Can I move my license to a new PC?',
        a: 'Yes. Use the license reset in your portal, or open a Discord ticket. How often you can move a key depends on the plan.',
      },
      {
        num: '06',
        q: 'Where are products listed?',
        a: 'Complete, Aimbot, and ESP & Wallhack plans live on our THE FINALS hacks product hub with feature lists and checkout when you are ready.',
      },
    ],
  },
  footer: {
    tagline: 'THE FINALS cheats for PC: aimbot, ESP, and wallhack.',
    explore: 'Explore',
    exploreLinks: [
      { href: '/', label: 'Feature overview', ariaLabel: 'Features', scrollTarget: 'features' },
      { href: `${productBase}complete/`, label: 'Complete cheats', ariaLabel: 'Complete plan' },
      { href: HUB_PATH, label: 'All products', ariaLabel: 'Products' },
      { href: '/blog/', label: 'THE FINALS guides', ariaLabel: 'Blog' },
      { href: '/forum/', label: 'Community forums', ariaLabel: 'Forums' },
      { href: '/reviews/', label: 'Player reviews', ariaLabel: 'Reviews' },
      { href: FAQ_PATH, label: 'Pre-purchase FAQ', ariaLabel: 'FAQ' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    about: 'About',
  },
  legalPages: {
    about: {
      title: 'About THE FINALS – forums, checkout paths for PC players',
      description:
        'We publish tier comparisons, setup notes, and live status for PC players comparing aimbot, ESP, and wallhack modules before checkout.',
      sections: [
        {
          heading: 'THE FINALS: Who we are',
          paragraphs: [
            'THE FINALS Cheats is an independent PC resource for aimbot, ESP, and wallhack products tied to Embark Studios and their arena shooter. We explain what each plan includes, how the loader works, and where to check live status before you queue.',
            'Product and game names on this site are for identification only. We do not represent Embark Studios, or any game publisher.',
          ],
        },
        {
          heading: 'What we offer',
          paragraphs: [
            'Complete, Aimbot, and ESP & Wallhack tiers cover different module sets on Windows 10 and 11. The forums and FAQ walk through configs, patch-day checks, and conservative presets for Cashout, World Tour, Quick Cash, and Ranked.',
            'Pages refresh when the loader or anti-cheat landscape changes. Always read the homepage status banner and Discord #status before you launch a session.',
          ],
        },
        {
          heading: 'How we stay accurate',
          paragraphs: [
            'Module lists on each product page match what the portal ships now, not an old forum screenshot. After a patch, check the status banner before you trust an older setup thread.',
            'If something on the site disagrees with your portal download, treat the portal as source of truth and open a support ticket with your order email.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Use Discord or email for loader errors, compatibility, and checkout questions. Include your order email, platform (Steam), and Windows version so staff can reproduce the issue quickly.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy – cookies, contact data when you browse',
      description:
        'Your privacy matters when you browse product pages. This overview explains how finalcheats.net handles analytics, cookies, contact messages, and secure checkout.',
      sections: [
        {
          heading: 'Privacy: Information we collect',
          paragraphs: [
            'We may collect basic analytics such as page views, device type, browser, and approximate region through Google Analytics when it is enabled. Checkout runs on external pages operated by the seller. We do not store payment card numbers on finalcheats.net.',
            'If you email support, we keep the address and message content until your ticket is resolved. Data-related requests should mention the email you used so we can locate prior threads.',
          ],
        },
        {
          heading: 'How we use data',
          paragraphs: [
            'Analytics show which product pages people use so we can fix broken links and improve content. We do not sell personal data or share it with ad networks beyond standard analytics processors configured in our account settings.',
            'Support tickets are used only to answer loader, license, and checkout questions. Delete requests are handled manually. See the section below on retention.',
          ],
        },
        {
          heading: 'Cookies and similar tech',
          paragraphs: [
            'We use basic analytics cookies to understand traffic patterns. You can block cookies in your browser; core pages remain readable without them.',
            'Third-party checkout pages may set their own cookies when you leave this site to complete a purchase. Review the seller’s notices before paying.',
          ],
        },
        {
          heading: 'Your choices and retention',
          paragraphs: [
            'You can opt out of analytics by using private browsing modes or blocking Google Analytics. For questions about data we hold, contact us through the Support page with the subject line “Data request”.',
            'Analytics logs rotate on the provider’s schedule. Support emails are kept for a reasonable period after closure, then archived or deleted unless law requires longer retention.',
          ],
        },
        {
          heading: 'Policy updates',
          paragraphs: [
            'We may revise this policy when tooling or checkout partners change. Material updates will be reflected on this page; continued use of the site after changes means you accept the revised terms.',
            'Purchase and refund rules remain in Terms & Conditions. For billing disputes, use Support rather than this page.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms for THE FINALS Cheats | License & Refunds',
      description:
        'Terms for buying THE FINALS cheats on finalcheats.net: license use, delivery, refunds, and account risk.',
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'Last updated: October 2026. By using finalcheats.net or buying a product listed here, you agree to these Terms & Conditions and our Privacy Policy.',
          ],
        },
        {
          heading: 'What you purchase',
          paragraphs: [
            'We sell THE FINALS cheat plans (Complete, Aimbot, ESP and Wallhack) through a portal and a Windows loader for THE FINALS on Steam.',
            'Product pages list what is included when you buy. Features can change when THE FINALS or anti-cheat systems update.',
          ],
        },
        {
          heading: 'Checkout and delivery',
          paragraphs: [
            'Payment and license delivery run on external checkout pages. finalcheats.net does not process or store payment card numbers.',
            'After purchase, use the portal from your order to download the current loader and setup notes before you launch THE FINALS.',
          ],
        },
        {
          heading: 'License use',
          paragraphs: [
            'Licenses are for your personal use only. Do not share loader files, portal logins, or license keys. Device limits depend on your plan and are enforced in the portal.',
          ],
        },
        {
          heading: 'Refunds and purchases',
          paragraphs: [
            'All sales are final once checkout completes. We do not refund change-of-mind purchases, account bans, anti-cheat penalties, or issues caused by ignoring setup guides or running modules while the status banner shows offline.',
            'If the product does not work as described on a supported setup (THE FINALS on Steam, Windows 10 or 11, the current loader from the portal, and the status banner showing online when you started), contact us through the Support page. Include your order email, Windows version, game build, and a screenshot or the exact loader error.',
            'We may, at our discretion, offer a fix, replacement access, or partial/full refund when we confirm a fault on our side. We are not obligated to approve every request.',
          ],
        },
        {
          heading: 'Availability and risk',
          paragraphs: [
            'Third-party tools for THE FINALS can conflict with game updates and anti-cheat systems. You use this software at your own risk, including possible account action.',
            'Check the homepage status banner before every session. Do not queue competitive modes while modules are offline or misaligned after a patch.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update these terms. The “Last updated” date at the top will change when we do. Continued use of the site after changes means you accept the revised terms.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'For terms, billing, or loader questions, use the buttons on the Support page. See also our Privacy Policy for how we handle site data.',
          ],
        },
      ],
    },
    support: {
      title: 'THE FINALS Cheats Support | Loader & Checkout',
      description:
        'THE FINALS Cheats support for loader setup, license moves, and checkout help at finalcheats.net.',
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Shop hack plans',
    browseCheatsMobile: 'Shop plans',
    homeAria: 'THE FINALS Cheats home',
    checkoutAria: 'Start checkout',
    discordAria: 'Join THE FINALS Cheats on Discord',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
  },
};
