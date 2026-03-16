import type { DiscountTier } from "./types";

export const DISCOUNT_TIERS: DiscountTier[] = [
  { min: 1, max: 1, percent: 0 },
  { min: 2, max: 4, percent: 8 },
  { min: 5, max: 9, percent: 18 },
  { min: 10, max: 19, percent: 28 },
  { min: 20, max: Infinity, percent: 38 },
];

export function getDiscountPercent(propertyCount: number): number {
  const tier = DISCOUNT_TIERS.find(
    (t) => propertyCount >= t.min && propertyCount <= t.max
  );
  return tier?.percent ?? 0;
}

export function calculatePrice(
  basePrice: number,
  propertyCount: number
): number {
  const discount = getDiscountPercent(propertyCount);
  return Math.round(basePrice * (1 - discount / 100) * 100) / 100;
}

export function calculateTotal(
  basePrice: number,
  propertyCount: number
): number {
  return Math.round(calculatePrice(basePrice, propertyCount) * propertyCount * 100) / 100;
}

export function formatPrice(amount: number): string {
  return amount.toFixed(2).replace(".", ",") + " \u20ac";
}
