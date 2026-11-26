export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
}

export const forumCategories = [
  { name: 'Setup & Loader', tone: 'blue', icon: 'settings' },
  { name: 'Aimbot', tone: 'orange', icon: 'featureAimbot' },
  { name: 'ESP & Wallhack', tone: 'green', icon: 'featureEsp' },
  { name: 'Purchasing', tone: 'purple', icon: 'instantDelivery' },
  { name: 'Patch Talk', tone: 'orange', icon: 'refresh' },
  { name: 'General', tone: 'purple', icon: 'users' },
] as const;

export const forumPosts: ForumPost[] = [
  {
    slug: 'first-loader-setup-windows-11',
    category: 'Setup & Loader',
    categoryTone: 'blue',
    title: 'First-time loader setup on Windows 11: what am I missing?',
    excerpt: 'Clean install, ran as admin, still stuck at “waiting for game window”. Anyone got a checklist?',
    author: 'finals_rookie_09',
    age: '3 hours ago',
    commentsCount: 5,
    upvotes: 94,
    flair: 'Setup help',
    body: [
      'Picked up a week key for THE FINALS and I cannot get past the loader screen. Game launches fine through Steam, but the client just sits on waiting for game window.',
      'I closed other overlays, ran the loader as administrator, and rebooted twice. Does fullscreen versus borderless matter, or am I starting the loader too early?',
    ],
    comments: [
      {
        author: 'cashout_night',
        age: '2 hours ago',
        score: 31,
        body: 'Borderless worked for me when fullscreen did not. I also wait until the main menu is up before I start the loader.',
      },
      {
        author: 'loader_wizard',
        age: '2 hours ago',
        score: 22,
        body: 'Start loader AFTER the main menu loads, not at the splash. Also close RGB software if it hooks the game.',
        replies: [
          {
            author: 'finals_rookie_09',
            age: '1 hour ago',
            score: 8,
            body: 'Borderless plus waiting for the main menu fixed it. The menu opened on the second try.',
          },
          {
            author: 'loader_wizard',
            age: '58 min. ago',
            score: 5,
            body: 'Nice. Save that profile so you do not tweak twelve things next session.',
          },
        ],
      },
      {
        author: 'still_stuck_x',
        age: '1 hour ago',
        score: -2,
        body: 'Did all that and still nothing. Support ticket open 24h with no reply which is annoying.',
      },
    ],
  },
  {
    slug: 'aimbot-smoothness-and-fov-sweet-spot',
    category: 'Aimbot',
    categoryTone: 'orange',
    title: 'Smoothness vs FOV: what looks natural in World Tour?',
    excerpt: 'Higher smooth feels lazy, lower smooth snaps on stream clips. Looking for a sane starting point.',
    author: 'soft_aim_dad',
    age: '5 hours ago',
    commentsCount: 5,
    upvotes: 118,
    flair: 'Tuning',
    body: [
      'On the aimbot plan in World Tour. I keep changing smoothness because the killcam looks either robotic or like I stopped aiming.',
      'How do you leave the FOV circle and smoothness alone for a whole session without second-guessing it?',
    ],
    comments: [
      {
        author: 'recoil_lab',
        age: '4 hours ago',
        score: 44,
        body: 'Keep the FOV circle small and smoothness high enough that it does not snap. Tighten it if you play close, leave it slower if you hold a lane.',
      },
      {
        author: 'stats_or_bust',
        age: '3 hours ago',
        score: 19,
        body: 'Body at range, head only when they are close. It looks less snappy on a replay.',
        replies: [
          {
            author: 'soft_aim_dad',
            age: '2 hours ago',
            score: 11,
            body: 'Tried body instead of head. It feels less obvious. Good call.',
          },
        ],
      },
      {
        author: 'honest_player',
        age: '2 hours ago',
        score: 7,
        body: 'Nothing saves bad positioning. These settings help but you still need cover discipline.',
      },
      {
        author: 'ranked_sweat',
        age: '90 min. ago',
        score: 3,
        body: 'Share your exact numbers bro, stop being vague lol',
      },
    ],
  },
  {
    slug: 'esp-boxes-too-bright-at-night-maps',
    category: 'ESP & Wallhack',
    categoryTone: 'green',
    title: 'Player ESP boxes way too bright on night maps',
    excerpt: 'Default colors blow out my vision on a dark Cashout. How do you tone it down without losing readability?',
    author: 'night_owl_esp',
    age: '7 hours ago',
    commentsCount: 4,
    upvotes: 67,
    body: [
      'Love having names and distance on, but the box outline is neon green and hurts after one round.',
      'Is there a recommended opacity or a second color profile for dark maps? Single monitor 1440p if that matters.',
    ],
    comments: [
      {
        author: 'vision_tweak',
        age: '6 hours ago',
        score: 28,
        body: 'Drop outline alpha to ~60% and use a dull teal. Keep distance text white, names soft yellow.',
      },
      {
        author: 'ultrawide_mike',
        age: '5 hours ago',
        score: 14,
        body: 'Two configs: “day” and “night”. Swap with hotkey before deploy. Takes 2 sec once saved.',
        replies: [
          {
            author: 'night_owl_esp',
            age: '4 hours ago',
            score: 9,
            body: 'Night profile saved. Eyes thank you.',
          },
        ],
      },
      {
        author: 'minimal_esp',
        age: '3 hours ago',
        score: 6,
        body: 'Skeleton off, corner boxes only. Less glow, still see peeks.',
      },
    ],
  },
  {
    slug: 'health-bars-worth-it-on-cashout',
    category: 'ESP & Wallhack',
    categoryTone: 'green',
    title: 'Are health bars worth turning on for Cashout?',
    excerpt: 'Names and health bars clutter the screen. Do they actually help or just noise?',
    author: 'cashout_main',
    age: '10 hours ago',
    commentsCount: 5,
    upvotes: 52,
    flair: 'Feature talk',
    body: [
      'I mostly play Cashout and the squad wants callouts. Health bars and names show on every player box.',
      'Do you leave health bars on, or drop names when the site gets crowded? Worried about FPS on a 1060.',
    ],
    comments: [
      {
        author: 'pilot_killer',
        age: '9 hours ago',
        score: 21,
        body: 'Health bars on, names off for me. Distance stays on so I can call range.',
      },
      {
        author: 'fps_watch',
        age: '8 hours ago',
        score: 12,
        body: 'On an older card I would skip skeleton and shorten max distance. The stutter eased up.',
      },
      {
        author: 'cashout_main',
        age: '7 hours ago',
        score: 4,
        body: 'Filters helped but icons still overlap in cap zones. Needs tighter UI options imo.',
        replies: [
          {
            author: 'pilot_killer',
            age: '6 hours ago',
            score: 8,
            body: 'Turn names off if the tags overlap. Shortening max distance helped more than anything else.',
          },
        ],
      },
      {
        author: 'vanilla_chad',
        age: '5 hours ago',
        score: -1,
        body: 'Just learn spawn timers like the rest of us',
      },
    ],
  },
  {
    slug: 'weekly-vs-monthly-key-value',
    category: 'Purchasing',
    categoryTone: 'purple',
    title: 'Weekly vs monthly key: which is the better fit?',
    excerpt: 'Trying the software for a weekend vs sticking with it for a long THE FINALS season.',
    author: 'budget_squad',
    age: '12 hours ago',
    commentsCount: 4,
    upvotes: 89,
    body: [
      'Friend said grab weekly to test stability after the last patch wave. I play maybe 4 nights a week.',
      'Is monthly always the smarter buy if you already know your rig runs it, or do people stack weeklies during sale periods?',
    ],
    comments: [
      {
        author: 'long_sub_gang',
        age: '11 hours ago',
        score: 33,
        body: 'If you play more than 10 sessions a month, monthly is the easier fit. Weekly is for patch uncertainty weeks.',
      },
      {
        author: 'refund_story',
        age: '10 hours ago',
        score: 9,
        body: 'Bought the month, then the game was down for a few days after an update. Support told me to wait for the portal build. Still annoying, but fair.',
      },
      {
        author: 'budget_squad',
        age: '9 hours ago',
        score: 5,
        body: 'Went monthly. Checkout was instant, key in email under a minute.',
        replies: [
          {
            author: 'long_sub_gang',
            age: '8 hours ago',
            score: 4,
            body: 'Welcome. Pin the status page before big game patches.',
          },
        ],
      },
    ],
  },
  {
    slug: 'payment-pending-no-key-yet',
    category: 'Purchasing',
    categoryTone: 'purple',
    title: 'Payment went through but no license key after 20 minutes',
    excerpt: 'Card charged, order shows complete, inbox empty. Normal delay or should I panic?',
    author: 'anxious_buyer',
    age: '1 day ago',
    commentsCount: 3,
    upvotes: 41,
    flair: 'Billing',
    body: [
      'Ordered a 7-day THE FINALS package with card. Dashboard says paid, nothing in spam either.',
      'How long does delivery usually take? Do I open a ticket or wait the full hour first?',
    ],
    comments: [
      {
        author: 'instant_mostly',
        age: '22 hours ago',
        score: 18,
        body: 'Check the portal login. The key sometimes shows up there before the email does.',
      },
      {
        author: 'support_fan',
        age: '20 hours ago',
        score: 11,
        body: 'Mine took 40 min during a patch weekend. Ticket got answer in ~2h with key resent.',
        replies: [
          {
            author: 'anxious_buyer',
            age: '18 hours ago',
            score: 6,
            body: 'Key showed in portal, email never came. All good now.',
          },
        ],
      },
    ],
  },
  {
    slug: 'patch-day-menu-not-opening',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'After today’s THE FINALS patch, the menu key does nothing',
    excerpt: 'Game updated this morning, loader says compatible but INSERT is dead in match.',
    author: 'patch_victim',
    age: '6 hours ago',
    commentsCount: 5,
    upvotes: 103,
    flair: 'Patch day',
    body: [
      'Auto-update hit overnight. New build number on the status banner looked green so I played ranked.',
      'Overlay never opens, no crash, just silent failure. Re-download loader or wait for a micro fix?',
    ],
    comments: [
      {
        author: 'status_checker',
        age: '5 hours ago',
        score: 38,
        body: 'Always redownload when build hash changes. Old loader folder is not enough.',
      },
      {
        author: 'patch_victim',
        age: '4 hours ago',
        score: 12,
        body: 'Fresh loader fixed menu. Wish the banner updated faster though.',
        replies: [
          {
            author: 'status_checker',
            age: '4 hours ago',
            score: 15,
            body: 'They usually post within a few hours. Bot lobby test before ranked saves accounts.',
          },
        ],
      },
      {
        author: 'late_to_party',
        age: '3 hours ago',
        score: 7,
        body: 'Same here, thought I got banned for a second lol',
      },
      {
        author: 'zero_patience',
        age: '2 hours ago',
        score: -3,
        body: 'Third patch this month that broke my night. considering quitting',
      },
    ],
  },
  {
    slug: 'how-long-wait-after-game-update',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'How long do you wait after a game update before you launch?',
    excerpt: 'Some people hop in instantly, others wait a day. What’s the safe routine?',
    author: 'patient_gamer',
    age: '2 days ago',
    commentsCount: 4,
    upvotes: 76,
    body: [
      'I usually check the status feed and Discord pins before launching. Still nervous after a buddy flagged a warning last season.',
      'Do you wait for community “green light” posts or trust the official status dot alone?',
    ],
    comments: [
      {
        author: 'risk_manager',
        age: '2 days ago',
        score: 29,
        body: 'Official status + fresh loader download + one bot match. If anything feels off, close and wait.',
      },
      {
        author: 'yolo_queue',
        age: '1 day ago',
        score: 5,
        body: 'I launch the same hour if the banner says online. Has been fine for me, but I would not tell someone else to copy that.',
      },
      {
        author: 'patient_gamer',
        age: '1 day ago',
        score: 8,
        body: 'Adopted the bot match rule. One weird stutter and I bail for the day.',
        replies: [
          {
            author: 'risk_manager',
            age: '1 day ago',
            score: 6,
            body: 'Smart. Patch days are not the time to hero queue.',
          },
        ],
      },
    ],
  },
  {
    slug: 'save-config-profiles-between-pcs',
    category: 'General',
    categoryTone: 'purple',
    title: 'Saving aimbot + ESP configs between two PCs',
    excerpt: 'Desktop and laptop. Do you share a config, or set each PC up again?',
    author: 'dual_rig',
    age: '1 day ago',
    commentsCount: 5,
    upvotes: 58,
    flair: 'Configs',
    body: [
      'I have an aimbot and ESP setup I like on the desktop. The laptop is still on defaults and I do not want to retune it every weekend.',
      'The menu says save, load, share, and delete. Is share enough to move a config, or am I screenshotting sliders?',
    ],
    comments: [
      {
        author: 'cloud_sync_user',
        age: '23 hours ago',
        score: 24,
        body: 'Use share on the config you saved, then load it on the other PC with the same key. I missed it the first time because it sits with save and delete.',
      },
      {
        author: 'dual_rig',
        age: '22 hours ago',
        score: 10,
        body: 'Share then load worked on the laptop. The config name matched.',
        replies: [
          {
            author: 'cloud_sync_user',
            age: '21 hours ago',
            score: 7,
            body: 'Rename profiles “desktop” / “laptop” so you do not overwrite by accident.',
          },
        ],
      },
      {
        author: 'manual_backup',
        age: '20 hours ago',
        score: 9,
        body: 'I still keep a copy of the settings written down. Share failed once when the portal was down.',
      },
      {
        author: 'lazy_config',
        age: '18 hours ago',
        score: 2,
        body: 'i just use one pc now too much hassle haha',
      },
    ],
  },
  {
    slug: 'obs-game-capture-showing-overlay',
    category: 'General',
    categoryTone: 'purple',
    title: 'OBS game capture still picking up the overlay?',
    excerpt: 'Recorded a clip and the boxes were still there. Is that expected?',
    author: 'small_streamer',
    age: '8 hours ago',
    commentsCount: 5,
    upvotes: 71,
    flair: 'Streaming',
    body: [
      'I looked for a capture-hide option and did not find one. Recorded two minutes with game capture and the player boxes were still in the clip.',
      'Is display capture worse than game capture, or should I just assume the overlay can show up?',
    ],
    comments: [
      {
        author: 'obs_nerd',
        age: '7 hours ago',
        score: 34,
        body: 'Record a short test before you go live, with the same capture mode you will actually use. If the boxes are in that clip, they are in the stream.',
      },
      {
        author: 'small_streamer',
        age: '6 hours ago',
        score: 14,
        body: 'Mine was cleaner on game capture than display capture. Still going to recheck after the next patch.',
        replies: [
          {
            author: 'obs_nerd',
            age: '6 hours ago',
            score: 9,
            body: 'Also hide preview sources when testing. Easy to fool yourself.',
          },
        ],
      },
      {
        author: 'paranoid_stream',
        age: '5 hours ago',
        score: 11,
        body: 'Record, rewatch on phone. If you see it, viewers will on VOD.',
      },
      {
        author: 'hater_101',
        age: '4 hours ago',
        score: -4,
        body: 'maybe dont cheat on stream genius',
      },
    ],
  },
  {
    slug: 'defender-exclusion-for-loader',
    category: 'Setup & Loader',
    categoryTone: 'blue',
    title: 'Windows Defender: add an exclusion or leave it?',
    excerpt: 'Quarantine pop-up once. Exclude folder or rely on built-in bypass?',
    author: 'secure_pc',
    age: '3 days ago',
    commentsCount: 4,
    upvotes: 63,
    body: [
      'Loader got flagged once, restored from quarantine, still works. Read mixed advice about exclusions making things worse.',
      'What do you do on a clean Win 11 install for THE FINALS sessions?',
    ],
    comments: [
      {
        author: 'it_guy_gaming',
        age: '3 days ago',
        score: 26,
        body: 'Exclude the loader folder only, not entire drive. Download from official panel each update.',
      },
      {
        author: 'no_touch_defender',
        age: '2 days ago',
        score: 8,
        body: 'Never excluded, just restore + allow. Zero issues 6 weeks.',
        replies: [
          {
            author: 'secure_pc',
            age: '2 days ago',
            score: 5,
            body: 'Trying no exclusion first. Folder whitelist if it acts up again.',
          },
        ],
      },
      {
        author: 'fresh_install',
        age: '2 days ago',
        score: 4,
        body: 'Virtual machine for testing, real rig for play. Overkill but safe.',
      },
    ],
  },
  {
    slug: 'triggerbot-vs-full-aim-sniper',
    category: 'Aimbot',
    categoryTone: 'orange',
    title: 'Visible check and distance: enough for longer sightlines?',
    excerpt: 'Full aim feels heavy across a Cashout site. Wondering if a shorter distance is enough.',
    author: 'scope_creep',
    age: '1 day ago',
    commentsCount: 3,
    upvotes: 47,
    body: [
      'Full aim feels heavy when the fight is across a site. I am thinking of a shorter max distance and the visible check, and aiming the rest myself.',
      'Does anyone leave aimbot on but cap the distance so it only helps up close?',
    ],
    comments: [
      {
        author: 'recon_main',
        age: '22 hours ago',
        score: 19,
        body: 'Short distance plus a small FOV is what I use. You still have to aim. It just stops reaching across the whole building.',
      },
      {
        author: 'clip_review',
        age: '20 hours ago',
        score: 11,
        body: 'Record yourself. A long lock still stands out in the killcam even if smoothness is high.',
        replies: [
          {
            author: 'scope_creep',
            age: '19 hours ago',
            score: 7,
            body: 'Capped the distance and left visible check on. Feels closer to how I already aim.',
          },
        ],
      },
    ],
  },
  {
    slug: 'skeleton-esp-fps-drop-1080ti',
    category: 'ESP & Wallhack',
    categoryTone: 'green',
    title: 'Skeleton ESP melting FPS on 1080 Ti',
    excerpt: 'Drops from 110 to 70 when skeleton on in arena World Tour.',
    author: 'old_gpu_warrior',
    age: '4 days ago',
    commentsCount: 5,
    upvotes: 55,
    body: [
      'Boxes and names are fine. Skeleton on everyone in a Cashout site hurts frametime.',
      'Is the max distance slider the only limit, or should I just leave skeleton off when the site is full?',
    ],
    comments: [
      {
        author: 'fps_tuner',
        age: '4 days ago',
        score: 22,
        body: 'Shorten max distance and leave skeleton off. Boxes and health were enough, and the frame rate came back.',
      },
      {
        author: 'old_gpu_warrior',
        age: '3 days ago',
        score: 9,
        body: 'That helped. Frame rate is usable again. I did not write the exact number down.',
        replies: [
          {
            author: 'fps_tuner',
            age: '3 days ago',
            score: 6,
            body: 'Also drop shadow quality in game. Double win.',
          },
        ],
      },
      {
        author: 'minimalist_esp',
        age: '3 days ago',
        score: 13,
        body: 'Skeleton off always. Corner box + health bar tells enough.',
      },
      {
        author: 'upgrade_when',
        age: '2 days ago',
        score: 2,
        body: 'time for a new gpu tbh',
      },
    ],
  },
  {
    slug: 'head-vs-chest-bone-priority',
    category: 'Aimbot',
    categoryTone: 'orange',
    title: 'Head vs body bone selection at range',
    excerpt: 'Head misses when they strafe. Is body more consistent?',
    author: 'tactical_tim',
    age: '2 days ago',
    commentsCount: 4,
    upvotes: 82,
    flair: 'Debate',
    body: [
      'Head priority looks sick when it connects but I lose trades at 40m+ on moving targets.',
      'Do you switch to body past a certain distance? The menu lists head, neck, body, and pelvis. I do not see a setting that swaps bones by itself.',
    ],
    comments: [
      {
        author: 'headshot_or_bust',
        age: '2 days ago',
        score: 15,
        body: 'Head only, lower smooth. Takes practice but TTK is worth it.',
      },
      {
        author: 'consistency_wins',
        age: '1 day ago',
        score: 27,
        body: 'Body as the default, head only when they are close. It stopped feeling like a coin flip.',
        replies: [
          {
            author: 'tactical_tim',
            age: '1 day ago',
            score: 12,
            body: 'Trying body as the default tonight. Already fewer empty bursts.',
          },
        ],
      },
      {
        author: 'mixed_bones',
        age: '1 day ago',
        score: 8,
        body: 'There is no auto swap in the list I have. I just pick body and leave it.',
      },
    ],
  },
  {
    slug: 'new-pc-license-transfer-hwid',
    category: 'General',
    categoryTone: 'purple',
    title: 'New PC: reset HWID or just log in again?',
    excerpt: 'Built a new rig, old license says device mismatch.',
    author: 'fresh_build_2026',
    age: '5 days ago',
    commentsCount: 4,
    upvotes: 49,
    body: [
      'Same account, new motherboard and SSD. Loader complains about hardware ID.',
      'Is the reset in the portal, or do I need support every time I change hardware?',
    ],
    comments: [
      {
        author: 'hwid_once',
        age: '5 days ago',
        score: 20,
        body: 'The portal has a reset button. I used it after a hardware change. It was not instant, but it did finish.',
      },
      {
        author: 'fresh_build_2026',
        age: '4 days ago',
        score: 11,
        body: 'Reset worked. Remember to deactivate old session first if option shows.',
        replies: [
          {
            author: 'hwid_once',
            age: '4 days ago',
            score: 7,
            body: 'Do not hammer the reset if the first one is still processing. Ask support if it fails.',
          },
        ],
      },
      {
        author: 'unlucky_reset',
        age: '3 days ago',
        score: -1,
        body: 'Support took 2 days for me. Self reset button was greyed out, no idea why.',
      },
    ],
  },
];

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}

export function getFeaturedForumPosts(limit: number): ForumPost[] {
  return [...forumPosts].sort((a, b) => b.upvotes - a.upvotes).slice(0, limit);
}

export function getRelatedForumPosts(slugs: string[], limit = 6): ForumPost[] {
  const picked: ForumPost[] = [];
  for (const slug of slugs) {
    const post = getForumPost(slug);
    if (post) picked.push(post);
    if (picked.length >= limit) break;
  }
  return picked;
}
