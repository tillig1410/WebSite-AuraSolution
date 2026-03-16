"use client";

import { PLANS } from "@/lib/constants";
import { PlanHero } from "@/components/plan-detail/plan-hero";
import { FeatureList } from "@/components/plan-detail/feature-list";
import { PricingSection } from "@/components/sections/pricing-section";
import { PlanCta } from "@/components/plan-detail/plan-cta";

const plan = PLANS.find((p) => p.slug === "pro")!;

export default function ProPage() {
  return (
    <>
      <PlanHero plan={plan} />
      <FeatureList features={plan.features} />
      <PricingSection highlightedSlug="pro" />
      <PlanCta plan={plan} />
    </>
  );
}
