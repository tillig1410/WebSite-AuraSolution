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
    <section id="tarifs" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tarifs simples et transparents
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un prix par logement, par mois. Plus vous avez de logements, moins
            vous payez.
          </p>
        </div>

        <div className="mt-10">
          <PropertySlider value={propertyCount} onChange={setPropertyCount} />
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
