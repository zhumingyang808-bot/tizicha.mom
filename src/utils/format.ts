import { PLANS, type Plan } from '@/data/plans';

export function getBrandPlans(brandId: string): Plan[] {
  return PLANS.filter((p) => p.brandId === brandId);
}

export function getStarterPlan(brandId: string): Plan | undefined {
  const brandPlans = getBrandPlans(brandId);
  return (
    brandPlans.find((p) => p.billingCycle === 'monthly') ??
    brandPlans.find((p) => p.billingCycle === 'annual') ??
    brandPlans[0]
  );
}

export function formatPrice(price: number): string {
  const clean = Number(price.toFixed(2));
  return `¥${clean}`;
}

export function formatPriceWithCycle(price: number, billingCycle: string, billingLabel: string): string {
  const unit =
    billingCycle === 'monthly'
      ? '月'
      : billingCycle === 'annual'
        ? '年'
        : billingCycle === 'quarterly'
          ? '季'
          : billingCycle === 'semi-annual'
            ? '半年'
            : billingCycle === 'one-time'
              ? '一次性'
              : billingLabel;
  return `${formatPrice(price)}/${unit}`;
}

export function formatTrafficDisplay(plan?: Plan): string {
  if (!plan || plan.trafficGb === null || plan.trafficGb <= 0) return '暂未公布';
  if (plan.billingCycle === 'one-time') return `${plan.trafficGb} GB/一次性`;
  return `${plan.trafficGb} GB/月`;
}

export function calcCostPerGb(price: number, trafficGb: number | null, multiplier: number | null = 1): string {
  if (!trafficGb || trafficGb <= 0) return '—';
  const mult = multiplier && multiplier > 0 ? multiplier : 1;
  const effectiveGb = trafficGb / mult;
  if (effectiveGb <= 0) return '—';
  const val = price / effectiveGb;
  return `¥${val.toFixed(3)}/GB`;
}

export function formatMonthlyEquiv(plan: Plan): string {
  if (plan.billingCycle === 'one-time' || plan.billingCycle === 'unknown') {
    return '一次性/暂未公布';
  }
  if (plan.monthlyEquivalent !== null) {
    return `约 ${formatPrice(plan.monthlyEquivalent)}/月`;
  }
  return '—';
}

export function formatAnnualCost(plan: Plan): string {
  if (plan.billingCycle === 'annual') {
    return formatPrice(plan.price);
  }
  if (plan.billingCycle === 'monthly') {
    return formatPrice(Number((plan.price * 12).toFixed(2)));
  }
  return '不适用';
}

export function countHanChars(text: string): number {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}
