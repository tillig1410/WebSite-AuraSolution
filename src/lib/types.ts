import type { LucideIcon } from "lucide-react";

export interface Feature {
  name: string;
  included: boolean;
  description?: string;
}

export interface Plan {
  slug: string;
  name: string;
  basePrice: number;
  tagline: string;
  target: string;
  highlighted: boolean;
  channels: string[];
  features: Feature[];
  icon: LucideIcon;
}

export interface DiscountTier {
  min: number;
  max: number;
  percent: number;
}
