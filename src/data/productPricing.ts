export type ProductPlanId = 'weekly' | 'monthly' | 'lifetime' | 'onetime';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  popular?: boolean;
}

const standardPlans: ProductPlan[] = [
  { id: 'weekly', label: '1 Week' },
  { id: 'monthly', label: '1 Month', popular: true },
  { id: 'lifetime', label: 'Lifetime' },
];

const ugcPlans: ProductPlan[] = [
  { id: 'onetime', label: 'One-time access' },
];

export function getProductPlans(productSlug: string): ProductPlan[] {
  if (productSlug === 'ugc') return ugcPlans;
  return standardPlans;
}

export function checkoutUrlWithPlan(baseUrl: string, _planId: ProductPlanId): string {
  return baseUrl;
}
