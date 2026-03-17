"use client";

import { useState } from "react";
import { PLANS } from "@/lib/constants";
import { PropertySlider } from "@/components/pricing/property-slider";
import { PricingCard } from "@/components/pricing/pricing-card";

interface PricingSectionProps {
  highlightedSlug?: string;
}

export function PricingSection({ highlightedSlug }: PricingSectionProps) {
  const [propertyCount, setPropertyCount] = useState(1);

  return (
    <section id="tarifs" className="relative bg-card/30 py-20 sm:py-28">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-[400px] w-[400px] translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/6 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/6 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Tarifs
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simples et transparents
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un prix par logement, par mois. Plus vous avez de logements, moins
            vous payez.
          </p>
        </div>

        <div className="mt-10">
          <PropertySlider value={propertyCount} onChange={setPropertyCount} />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.slug}
              plan={
                highlightedSlug
                  ? { ...plan, highlighted: plan.slug === highlightedSlug }
                  : plan
              }
              propertyCount={propertyCount}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
