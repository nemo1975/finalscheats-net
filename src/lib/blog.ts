import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

/** Newest first, then prompt list order when dates match. */
export const BLOG_LIST_ORDER = [
  'the-finals-cheat-menu-guide',
  'hwid-spoofer-for-a-new-pc',
  'the-finals-cheats-what-you-get',
  'cloud-dma-add-on-explained',
  'best-the-finals-cheats',
  'the-finals-aimbot-esp-features',
  'the-finals-cheat-pricing',
  'the-finals-esp-wallhack-explained',
  'the-finals-cheat-setup-guide',
  'the-finals-ban-risk-explained',
  'how-to-choose-a-the-finals-cheat-provider',
  'the-finals-config-presets',
  'the-finals-hwid-reset-guide',
  'the-finals-cheat-troubleshooting-faq',
  'the-finals-practice-and-casual-play',
  'the-finals-free-vs-paid-cheats',
] as const;

export const BLOG_PAGE_SIZE = 12;

export async function getAllBlogPosts(): Promise<BlogEntry[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => {
    const dateDiff = b.data.date.getTime() - a.data.date.getTime();
    if (dateDiff !== 0) return dateDiff;
    const ai = BLOG_LIST_ORDER.indexOf(a.id as (typeof BLOG_LIST_ORDER)[number]);
    const bi = BLOG_LIST_ORDER.indexOf(b.id as (typeof BLOG_LIST_ORDER)[number]);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}

export function blogPageCount(total: number): number {
  return Math.max(1, Math.ceil(total / BLOG_PAGE_SIZE));
}

export function paginateBlogPosts(posts: BlogEntry[], page: number): BlogEntry[] {
  const start = (page - 1) * BLOG_PAGE_SIZE;
  return posts.slice(start, start + BLOG_PAGE_SIZE);
}

const BLOG_READ_LABELS: Record<string, string> = {
  'the-finals-cheat-menu-guide': 'Read the menu guide',
  'hwid-spoofer-for-a-new-pc': 'Read the spoofer guide',
  'the-finals-cheats-what-you-get': 'Read what you get',
  'cloud-dma-add-on-explained': 'Read the Cloud DMA guide',
  'best-the-finals-cheats': 'Read buyer guide',
  'the-finals-aimbot-esp-features': 'Read settings guide',
  'the-finals-cheat-pricing': 'Read pricing guide',
  'the-finals-esp-wallhack-explained': 'Read ESP guide',
  'the-finals-cheat-setup-guide': 'Read setup guide',
  'the-finals-ban-risk-explained': 'Read ban risk guide',
  'how-to-choose-a-the-finals-cheat-provider': 'Read provider checklist',
  'the-finals-config-presets': 'Read preset guide',
  'the-finals-hwid-reset-guide': 'Read HWID guide',
  'the-finals-cheat-troubleshooting-faq': 'Read troubleshooting FAQ',
  'the-finals-practice-and-casual-play': 'Read casual play guide',
  'the-finals-free-vs-paid-cheats': 'Read free vs paid guide',
};

/** Unique card CTA per post (not "read more"). */
export function blogReadGuideLabel(slug: string, title: string): string {
  return BLOG_READ_LABELS[slug] ?? `Read ${title.split(':')[0]?.trim() ?? 'guide'}`;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogEntry | undefined> {
  const posts = await getAllBlogPosts();
  return posts.find((post) => post.id === slug);
}

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function formatBlogDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(4, Math.round(words / 220));
}

export function getRelatedBlogPosts(post: BlogEntry, all: BlogEntry[], limit = 3): BlogEntry[] {
  const others = all.filter((p) => p.id !== post.id);
  const sameCategory = others.filter((p) => p.data.category === post.data.category);
  const pool = sameCategory.length >= limit ? sameCategory : others;
  return pool.slice(0, limit);
}
