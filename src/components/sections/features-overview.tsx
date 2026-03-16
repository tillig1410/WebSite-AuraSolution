"use client";

import { MAIN_FEATURES } from "@/lib/constants";
import { FeatureCard } from "./feature-card";

export function FeaturesOverview() {
  return (
    <section id="fonctionnalites" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tout ce dont vous avez besoin
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Alfred automatise la communication avec vos voyageurs sans vous
            remplacer. Vous restez toujours inform\u00e9 et aux commandes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MAIN_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
