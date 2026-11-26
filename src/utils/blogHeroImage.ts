import { webpSrc } from './responsiveImage';

/** Old blog frontmatter .jpg paths → current gameplay PNG masters. */
const LEGACY_HERO_MAP: Record<string, string> = {
  '/images/gameplay/best-battlefield-6-cheats.jpg': '/images/gameplay/finals-player-esp.png',
  '/images/gameplay/battlefield-6-aimbot-esp.jpg': '/images/gameplay/finals-aimbot.png',
  '/images/gameplay/battlefield-6-cheat-pricing.jpg': '/images/gameplay/finals-distance-esp.png',
  '/images/gameplay/battlefield-6-esp-wallhack.jpg': '/images/gameplay/finals-cover-esp.png',
  '/images/gameplay/battlefield-6-cheat-setup.jpg': '/images/gameplay/finals-skeleton-esp.png',
  '/images/gameplay/battlefield-6-ban-risk.jpg': '/images/gameplay/finals-aimbot.png',
  '/images/gameplay/battlefield-6-cheat-provider.jpg': '/images/gameplay/finals-player-esp.png',
  '/images/gameplay/battlefield-6-config-presets.jpg': '/images/gameplay/finals-skeleton-esp.png',
  '/images/gameplay/battlefield-6-hwid-reset.jpg': '/images/gameplay/finals-distance-esp.png',
  '/images/gameplay/battlefield-6-troubleshooting.jpg': '/images/gameplay/finals-cover-esp.png',
  '/images/gameplay/battlefield-6-bot-lobbies.jpg': '/images/gameplay/finals-player-esp.png',
  '/images/gameplay/battlefield-6-free-vs-paid.jpg': '/images/gameplay/finals-aimbot.png',
};

export function resolveBlogHeroSource(heroImage: string): string {
  return LEGACY_HERO_MAP[heroImage] ?? heroImage;
}

export function blogCardImageSrc(heroImage: string, _slug: string, width = 640): string {
  return webpSrc(resolveBlogHeroSource(heroImage), width);
}
