"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Plan } from "@/lib/types";
import { calculatePrice, formatPrice, getDiscountPercent } from "@/lib/pricing-utils";

interface PricingCardProps {
  plan: Plan;
  propertyCount: number;
}

export function PricingCard({ plan, propertyCount }: PricingCardProps) {
  const discount = getDiscountPercent(propertyCount);
  const discountedPrice = calculatePrice(plan.basePrice, propertyCount);
  const Icon = plan.icon;

  return (
    <div
      className={`relative flex flex-col rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        plan.highlighted
          ? "border-primary/60 bg-card shadow-2xl shadow-primary/15 ring-1 ring-primary/30 hover:shadow-primary/25"
          : "border-border/50 bg-card/60 hover:border-border hover:shadow-xl"
      }`}
      style={
        plan.highlighted
          ? { background: "radial-gradient(ellipse at top, oklch(0.76 0.10 68 / 0.06) 0%, transparent 70%)" }
          : undefined
      }
    >
      {/* Gold gradient top line on highlighted */}
      {plan.highlighted && (
        <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary to-transparent" />
      )}

      {plan.highlighted && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 text-primary-foreground shadow-lg shadow-primary/30">
          Populaire
        </Badge>
      )}

      {/* Header */}
      <div className="pb-4 pt-6 text-center px-6">
        <div
          className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 hover:scale-110 ${
            plan.highlighted ? "bg-primary/20 ring-1 ring-primary/30" : "bg-muted"
          }`}
        >
          <Icon
            className={`h-6 w-6 ${plan.highlighted ? "text-primary" : "text-muted-foreground"}`}
          />
        </div>
        <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
        <span className="mt-2 inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
          {plan.target}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-6 px-6 pb-6">
        {/* Price */}
        <div className="text-center">
          {discount > 0 ? (
            <div className="flex items-center justify-center gap-2">
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(plan.basePrice)}
              </p>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                −{discount}%
              </span>
            </div>
          ) : (
            <div className="h-5" />
          )}
          <div className="flex items-baseline justify-center gap-1">
            <span
              className={`text-4xl font-bold ${
                plan.highlighted ? "text-primary" : "text-foreground"
              }`}
            >
              {formatPrice(discountedPrice)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            par logement / mois
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-2.5">
          {plan.features.map((feature) => (
            <li key={feature.name} className="flex items-start gap-2.5">
              {feature.included ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-border" />
              )}
              <span
                className={`text-sm ${
                  feature.included
                    ? "text-foreground"
                    : "text-muted-foreground/40 line-through"
                }`}
              >
                {feature.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-3 px-6 pb-6 pt-4">
        <Link
          href="#"
          className={buttonVariants({
            variant: plan.highlighted ? "default" : "outline",
            className: plan.highlighted
              ? "w-full bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
              : "w-full border-border/50 hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
          })}
        >
          S&apos;abonner
        </Link>
        <Link
          href={`/plans/${plan.slug}`}
          className="text-center text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          En savoir plus
        </Link>
      </div>
    </div>
  );
}
