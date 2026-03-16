import { Check, X } from "lucide-react";
import type { Feature } from "@/lib/types";

interface FeatureListProps {
  features: Feature[];
}

export function FeatureList({ features }: FeatureListProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-bold text-foreground">
          Fonctionnalit\u00e9s incluses
        </h2>

        <div className="space-y-4">
          {features.map((feature) => (
            <div
              key={feature.name}
              className={`flex items-center gap-3 rounded-lg border p-4 ${
                feature.included
                  ? "border-green-200 bg-green-50/50"
                  : "border-slate-100 bg-slate-50/50"
              }`}
            >
              {feature.included ? (
                <Check className="h-5 w-5 shrink-0 text-green-500" />
              ) : (
                <X className="h-5 w-5 shrink-0 text-slate-300" />
              )}
              <span
                className={
                  feature.included
                    ? "font-medium text-foreground"
                    : "text-muted-foreground line-through"
                }
              >
                {feature.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
