export const REVIEW_SUMMARY = {
  total: 127,
  average: 4.6,
};

export type ReviewProductFilter =
  | 'all'
  | 'complete'
  | 'aimbot'
  | 'esp'
  | 'setup'
  | 'license'
  | 'purchasing';

export interface SiteReview {
  author: string;
  when: string;
  /** Display label */
  product: string;
  body: string;
  rating: number;
  /** ISO-ish sort key YYYY-MM from when field */
  sortDate: string;
  filter: ReviewProductFilter;
}

export const REVIEW_FILTER_LABELS: Record<ReviewProductFilter, string> = {
  all: 'All products',
  complete: 'Complete suite',
  aimbot: 'Aimbot',
  esp: 'ESP & wallhack',
  setup: 'Setup & loader',
  license: 'License / HWID',
  purchasing: 'Checkout',
};

function review(
  author: string,
  when: string,
  product: string,
  body: string,
  filter: ReviewProductFilter,
  rating = 5,
): SiteReview {
  const [mon, year] = when.split(' ');
  const monthMap: Record<string, string> = {
    Jan: '01',
    Feb: '02',
    Mar: '03',
    Apr: '04',
    May: '05',
    Jun: '06',
    Jul: '07',
    Aug: '08',
    Sep: '09',
    Oct: '10',
    Nov: '11',
    Dec: '12',
  };
  const sortDate = `${year}-${monthMap[mon] ?? '06'}-01`;
  return { author, when, product, body, filter, rating, sortDate };
}

export const featuredReviews: SiteReview[] = [
  review(
    'MaceActual',
    'Feb 2026',
    'Complete suite',
    'Best one I have used. Tight FOV, a bit of smoothness, distance capped so Cashout stays readable.',
    'complete',
    5,
  ),
  review(
    'site_runner',
    'Jan 2026',
    'ESP & wallhack',
    'Best ESP I have run. Boxes and health bars, nothing else.',
    'esp',
    5,
  ),
  review(
    'northbound42',
    'Mar 2026',
    'Aimbot module',
    'Body bone plus visible check. It stopped pulling through walls. Best aimbot I have had here.',
    'aimbot',
    5,
  ),
  review(
    'Sera_PC',
    'Dec 2025',
    'Complete suite',
    'Windows 11, Steam, loader opened first try.',
    'complete',
    5,
  ),
  review(
    'duoqueue_fail',
    'Feb 2026',
    'Purchasing',
    'Key landed in a couple of minutes. Easiest checkout I have done.',
    'purchasing',
    5,
  ),
  review(
    'quiet_scope',
    'Jan 2026',
    'Aimbot module',
    'FOV circle on and smoothness up. Still have to shoot, but it feels right.',
    'aimbot',
    5,
  ),
  review(
    'patchday_grump',
    'Mar 2026',
    'Complete suite',
    'Sat out a patch day, then the portal build worked and my config was still there.',
    'complete',
    4,
  ),
  review(
    'OBS_guy',
    'Feb 2026',
    'ESP & wallhack',
    'Cleanest boxes I have used. I turn them off before I stream.',
    'esp',
    5,
  ),
  review(
    'newhwidwho',
    'Jan 2026',
    'License / HWID',
    'New PC. Portal reset worked and the saved config came with it.',
    'license',
    5,
  ),
];

export const extendedReviews: SiteReview[] = [
  review(
    'ridge_runner',
    'Mar 2026',
    'Complete suite',
    'Shrunk the FOV and added smoothness. Clips stopped looking like a magnet.',
    'complete',
    5,
  ),
  review(
    'ctrl_alt_defeat',
    'Feb 2026',
    'ESP & wallhack',
    'Names off indoors. Health and distance stay on. Clearest wallhack I have used.',
    'esp',
    5,
  ),
  review(
    'late_shift_gamer',
    'Jan 2026',
    '1 Week key',
    'Week key opened on Steam the first try. Renewed that night.',
    'purchasing',
    5,
  ),
  review(
    'salty_squadlead',
    'Dec 2025',
    'Aimbot module',
    'Visible check is why I stayed. It only aims at people I can actually see.',
    'aimbot',
    5,
  ),
  review(
    'kb_m_and_mouse',
    'Mar 2026',
    'Setup',
    'Defender blocked the zip. After an exclusion, the loader and menu bind worked.',
    'setup',
    5,
  ),
  review(
    'zero_day_zed',
    'Feb 2026',
    'Complete suite',
    'Offline after Friday’s patch, fine by Sunday. Same config.',
    'complete',
    5,
  ),
];

export function getAllSiteReviews(): SiteReview[] {
  return [...featuredReviews, ...extendedReviews];
}
