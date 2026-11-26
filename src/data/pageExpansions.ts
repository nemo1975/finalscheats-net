import { DISCORD_URL, FAQ_PATH, HUB_PATH, PRODUCT_BASE, SUPPORT_EMAIL } from '../config/site';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { REVIEW_SUMMARY } from '../data/reviews';
import type { ExpansionCta, ExpansionFaq, ExpansionSection, ExpansionTable } from './pageExpansions.types';

const checkout = PRIMARY_CHECKOUT_PATH;

export const supportExpansion = {
  sections: [
    {
      heading: 'Support: who this page is for',
      paragraphs: [
        'This page is for people who already bought a THE FINALS plan, or who are about to, and need help with the loader, a license move, or checkout. Email and Discord both work. Put the details in the first message so nobody has to guess.',
        'If you have not purchased yet, read the product comparison on our plans hub, the pre-purchase FAQ, and live status on the homepage before you pay. Support cannot override anti-cheat downtime shown on the status banner.',
      ],
    },
    {
      heading: 'What support can help with',
      subheading: 'Loader and license issues',
      paragraphs: [
        'Typical tickets are loader errors, a missing key after payment, an HWID reset after a new PC, and a config that will not load. Include the order email, Windows 10 or 11, and that you launch through Steam.',
        'On patch day, wait until the status banner says online before you reinstall. Use the portal link from support. Do not download a loader from a Discord DM.',
      ],
    },
    {
      heading: 'Checkout and billing questions',
      paragraphs: [
        'Checkout runs on the seller’s secure page linked from our site. We do not store card numbers on finalcheats.net. If payment succeeded but your portal is empty, open a ticket with the processor receipt ID and the email used at checkout.',
        'Refund rules are in the Terms. Support can look at a fix or a replacement when the product fails on a supported setup and the banner was online. Change-of-mind refunds are not offered.',
      ],
    },
    {
      heading: 'Response times and channels',
      paragraphs: [
        `Email ${SUPPORT_EMAIL} when you want the conversation on record. Discord is better for a live loader walkthrough. Use the invite on the homepage and open a ticket. Do not paste keys in public chat.`,
        'Include screenshots of loader errors (redact personal emails if you post publicly in the forum). Support is advertised as 24/7, but complex patch-day queues can add delay; check #status before you escalate.',
      ],
    },
  ] satisfies ExpansionSection[],
  table: {
    caption: 'Support checklist: include in every ticket',
    headers: ['Item', 'Why it matters'],
    rows: [
      ['Order email', 'Matches your portal login and license key'],
      ['Plan tier (Complete, Aimbot, ESP)', 'Determines which modules you should see'],
      ['Windows version + build', 'Loader builds differ between 10 and 11'],
      ['Steam', 'THE FINALS on PC launches through Steam'],
      ['Exact error text or screenshot', 'Avoids guesswork on generic “menu not opening” reports'],
      ['Last time status banner showed online', 'Shows whether you ignored an offline warning'],
    ],
  } satisfies ExpansionTable,
  faqs: [
    {
      id: 'support-response-time',
      q: 'How fast does support usually reply?',
      a: 'Simple loader questions often get a first reply within a few hours on Discord; email may take longer on patch days. Include the checklist items so your ticket is not bounced for missing info.',
    },
    {
      id: 'support-hwid',
      q: 'How do I request an HWID reset?',
      a: 'Start the reset from the portal when the option is there, or email support with your order email and why the hardware changed. How often you can do it depends on the plan.',
    },
    {
      id: 'support-patch',
      q: 'The loader stopped working after a game update. What now?',
      a: 'Do not keep using the old config. Check the homepage banner and Discord #status. When it says online, download the portal build and try it in Quick Cash first.',
    },
    {
      id: 'support-payment',
      q: 'Which payment methods work at checkout?',
      a: 'Use the methods shown on the seller checkout page. Card, PayPal, and crypto are the ones called out in our setup notes. Confirm the live list before you pay, and pick weekly, monthly, or lifetime on that page.',
    },
    {
      id: 'support-refunds',
      q: 'Can support issue a refund?',
      a: 'Support follows the Terms & Conditions: sales are final for change-of-mind, bans, or ignoring setup guides. They may help with fixes or portal access when the product fails on a supported setup while status showed online.',
    },
    {
      id: 'support-discord-email',
      q: 'Should I use Discord or email?',
      a: 'Use Discord for interactive setup help; use email when you need a written record for billing or HWID issues. Never share license keys in public forum threads.',
    },
    {
      id: 'support-platform',
      q: 'Does support cover console or macOS?',
      a: 'No. Plans are for THE FINALS on Windows 10/11 via Steam only. Console and macOS are unsupported.',
    },
    {
      id: 'support-sharing',
      q: 'Can I share my loader with a friend?',
      a: 'No. Licenses are personal. Sharing keys or portal logins violates the Terms and can revoke access. Each player needs their own plan from checkout.',
    },
  ] satisfies ExpansionFaq[],
  trustHeading: 'Proof and community context',
  trustItems: [
    `${REVIEW_SUMMARY.total}+ written reviews, averaging ${REVIEW_SUMMARY.average.toFixed(1)} stars, are on the ratings page. Read them before you open a ticket about what the product should feel like.`,
    'Forum threads linked from the product pages cover a lot of the same loader errors. Search there before you post the same question again.',
  ],
  cta: {
    heading: 'Still stuck?',
    body: 'Gather the checklist items above, then reach out through Discord or email. For plan comparisons or module lists, visit the product hub or full FAQ first.',
    primaryLabel: 'Email support',
    primaryHref: `mailto:${SUPPORT_EMAIL}`,
    secondaryLabel: 'Browse setup FAQ',
    secondaryHref: FAQ_PATH,
  } satisfies ExpansionCta,
};

export const aboutExpansion = {
  sections: [
    {
      heading: 'THE FINALS: what this site covers',
      paragraphs: [
        'THE FINALS Cheats is a PC site for comparing aimbot, ESP, wallhack, and the full suite before checkout. The pages list modules, setup notes, and forum links. This is not official game support.',
        'Most people who land here want the module list, not a slogan: what Complete includes, what the aimbot plan leaves out, how the key arrives, and where patch-day status is posted.',
      ],
    },
    {
      heading: 'Forums, checkout paths, and player resources',
      paragraphs: [
        `The forum has setup threads, capture notes, and Cashout tuning from other buyers. Checkout starts on the plans hub and finishes on the seller page linked through ${checkout}. Durations and modules match the product pages.`,
        'Use the blog for long-form comparisons (pricing, ban risk, HWID resets) and the FAQ for quick filters by topic. Reviews summarize buyer feedback without replacing your own due diligence on status and compatibility.',
      ],
    },
    {
      heading: 'How plans differ on this site',
      subheading: 'Complete, Aimbot, and ESP / wallhack',
      paragraphs: [
        'Complete is 29 modules: 12 aimbot, 9 visual, 8 misc. Aimbot is the tracking list without the ESP suite. ESP is boxes, skeletons, snaplines, and health, and it does not aim for you.',
        'Each product page lists the modules, the setup steps, and the system requirements (Windows 10/11, Steam). Upgrade paths are explained on tier pages when you outgrow a smaller plan.',
      ],
    },
    {
      heading: 'Updates, accuracy, and independence',
      paragraphs: [
        'When THE FINALS or anti-cheat systems change, we update product copy, blog posts, and status reminders. Module lists should match the portal; if they diverge, trust the portal download and ask support.',
        'We are not affiliated with Embark Studios. Game names are used so you know which game the plans are for. Third-party tools break the game rules and can get an account acted on. Read the ban-risk article before you buy.',
      ],
    },
  ] satisfies ExpansionSection[],
  table: {
    caption: 'THE FINALS site map for new visitors',
    headers: ['Resource', 'Best for'],
    rows: [
      ['Plans hub', 'Comparing Complete, Aimbot, and ESP tiers'],
      ['Product detail pages', 'Module lists, screenshots, acquisition steps'],
      ['FAQ index', 'Filtered answers on setup, safety, and plans'],
      ['Forum', 'Player threads on configs and patch day'],
      ['Blog', 'Long guides on pricing, ESP layouts, and HWID resets'],
      ['Support', 'Loader errors, billing, and HWID resets'],
    ],
  } satisfies ExpansionTable,
  faqs: [
    {
      id: 'about-what-is',
      q: 'Is this the official THE FINALS website?',
      a: 'No. This is an independent resource and storefront front-end for third-party PC tools. Embark Studios does not operate or endorse this site.',
    },
    {
      id: 'about-buy',
      q: 'Where do I actually purchase a plan?',
      a: `Pick a plan on the hub, then checkout through the seller link (${checkout}). The key and loader show up in the portal after payment.`,
    },
    {
      id: 'about-forum-faq',
      q: 'Should I read the forum or the FAQ first?',
      a: 'Start with the FAQ for structured answers. Use the forum for anecdotal tuning tips and patch-day chatter linked from product pages.',
    },
    {
      id: 'about-updates',
      q: 'How often is content updated?',
      a: 'Product pages and blog posts are revised when modules or loader requirements change. Always check the live status banner before you play after a patch.',
    },
    {
      id: 'about-platforms',
      q: 'Which platforms do you cover?',
      a: 'Windows 10 and 11 for THE FINALS through Steam. Console and macOS are out of scope.',
    },
    {
      id: 'about-risk',
      q: 'Does buying here guarantee I will not be banned?',
      a: 'No. Third-party tools carry risk. We document status and setup honestly, but you accept ban risk when you use cheats.',
    },
    {
      id: 'about-modules',
      q: 'How many modules are in Complete?',
      a: 'Complete includes 29 modules: 12 aimbot, 9 visual, and 8 misc tools. The smaller plans are subsets of that list. The tables on each product page show which rows they keep.',
    },
    {
      id: 'about-help',
      q: 'Where do I get human help?',
      a: `Visit the Support page for email (${SUPPORT_EMAIL}) and Discord linked from the homepage. Include order email and platform details in tickets.`,
    },
  ] satisfies ExpansionFaq[],
  trustHeading: 'Social proof we can show today',
  trustItems: [
    `The ratings page lists ${REVIEW_SUMMARY.total}+ entries with an average of ${REVIEW_SUMMARY.average.toFixed(1)} stars. Filter by product or setup topic before you buy.`,
  ],
  cta: {
    heading: 'Ready to compare plans?',
    body: 'Move from this overview to the plans hub, pick a tier, and read acquisition steps before checkout. Check status on the homepage first.',
    primaryLabel: 'Compare hack plans',
    primaryHref: HUB_PATH,
    secondaryLabel: 'Read player reviews',
    secondaryHref: '/reviews/',
  } satisfies ExpansionCta,
};

export const productHubExpansion = {
  sections: [
    {
      heading: 'Cheats hub intro: pick the right THE FINALS tier',
      paragraphs: [
        'Compare Complete (29 modules), Aimbot (12 tracking modules), and ESP (9 visual modules) before you pay. Key length, weekly, monthly, or lifetime, is chosen on the checkout page.',
        'Each plan is delivered in the portal, with free updates while the key is active. Check the homepage banner before you launch, especially after a game or anti-cheat patch.',
      ],
    },
    {
      heading: 'What each plan includes',
      subheading: 'Modules and focus',
      paragraphs: [
        'Complete is the full list: aimbot smoothness, FOV, bones, team and bot filters, a visible check, player and bot ESP, skeletons, snaplines, health bars, the crosshair tools, config save and share, menu binds, and an FPS limit.',
        'Aimbot keeps the tracking controls and leaves the visuals out. ESP keeps the overlays and does not move your crosshair, which is the plan people use when they only want to read a Cashout or World Tour fight.',
      ],
    },
    {
      heading: 'Checkout and delivery',
      paragraphs: [
        'Weekly, monthly, and lifetime are chosen on the seller checkout page behind each Buy button. The key shows up in the portal after payment.',
        'Card, PayPal, and crypto are the methods named in our setup notes. Confirm the live checkout page before you pay. HWID resets are in the portal, or through support if you change PCs.',
      ],
    },
    {
      heading: 'Setup path after purchase',
      paragraphs: [
        'The steps on each product page are the same shape: check status, pick a plan, pay, download the loader, try it in Quick Cash, then save a config if you like it.',
        'You need Windows 10 or 11, 64-bit, THE FINALS on Steam, and a PC that can already run the game. The loader does not go in the game folder. The ban risk is still there.',
      ],
    },
  ] satisfies ExpansionSection[],
  table: {
    caption: 'Plan comparison: Complete vs Aimbot vs ESP / wallhack',
    headers: ['', 'Complete', 'Aimbot', 'ESP / wallhack'],
    rows: [
      ['Module count', '29 (12 + 9 + 8 misc)', '12 aimbot modules', '9 visual modules'],
      ['Best for', 'Full-suite players', 'Tracking without full ESP', 'Map awareness without aim automation'],
      ['Typical modes', 'Cashout, World Tour, Ranked', 'Fights where you only want aim help', 'Reading a site without aim help'],
      ['Upgrade path', 'Already the full list', 'Move to Complete at checkout', 'Move to Complete at checkout'],
      ['Weekly / monthly / lifetime', 'Weekly, monthly, or lifetime', 'Same plan options', 'Same plan options'],
    ],
  } satisfies ExpansionTable,
  faqs: [
    {
      id: 'hub-beginner',
      q: 'Which plan should a first-time buyer choose?',
      a: 'If you want both tracking and visuals, start with Complete. If you only need ESP callouts, pick ESP / wallhack. If you already see enemies and only need aim help, pick Aimbot.',
    },
    {
      id: 'hub-updates',
      q: 'Are updates included?',
      a: 'Yes. Updates during the active key are included. Still check status after a THE FINALS patch before you launch.',
    },
    {
      id: 'hub-requirements',
      q: 'What PC setup is required?',
      a: 'Windows 10 or 11, THE FINALS through Steam, and a portal account after checkout. See each product page for the full requirement list.',
    },
    {
      id: 'hub-payment',
      q: 'How does checkout work from this hub?',
      a: 'Pick a plan, click Buy, and finish on the seller checkout page. The loader is in the portal after that. Do not use a download link from somewhere else.',
    },
    {
      id: 'hub-ban-risk',
      q: 'What ban risk should I expect?',
      a: 'Any third-party tool can trigger anti-cheat action. Read our ban-risk blog post and never play ranked while status shows offline or testing.',
    },
    {
      id: 'hub-hwid',
      q: 'Can I move my key to a new PC?',
      a: 'Use the HWID reset flow in the portal or contact support with your order email. Frequency limits depend on your plan.',
    },
    {
      id: 'hub-stream',
      q: 'Will overlays show on stream?',
      a: 'There is no capture-hide module in the list. Test OBS or Discord capture locally before you go live. The forum thread on game capture is the place other players compare notes.',
    },
    {
      id: 'hub-support',
      q: 'Where do I get help after buying?',
      a: `Open the Support page for ${SUPPORT_EMAIL} and Discord, or search forum threads linked from your product detail page.`,
    },
  ] satisfies ExpansionFaq[],
  trustHeading: 'Before you buy',
  trustItems: [
    `${REVIEW_SUMMARY.total}+ reviews (${REVIEW_SUMMARY.average.toFixed(1)} average) are on the ratings page. Filter by Complete, Aimbot, or ESP.`,
    'The homepage banner and Discord #status are the online/offline notice. Do not queue if either one says the build is down.',
  ],
  cta: {
    heading: 'Choose a tier and checkout',
    body: 'Open a product detail page for screenshots and the full module list, then return here to pick your key duration when you are ready to pay.',
    primaryLabel: 'View Complete suite',
    primaryHref: `${PRODUCT_BASE}complete/`,
    secondaryLabel: 'Read pricing guide',
    secondaryHref: '/blog/the-finals-cheat-pricing/',
  } satisfies ExpansionCta,
};

export function expansionFaqsToSchema(faqs: ExpansionFaq[]) {
  return faqs.map((item) => ({ q: item.q, a: item.a }));
}
