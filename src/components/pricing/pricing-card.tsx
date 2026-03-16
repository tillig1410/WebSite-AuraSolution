"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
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
    <Card
      className={`relative flex flex-col transition-all hover:shadow-lg ${
        plan.highlighted
          ? "border-primary shadow-md ring-2 ring-primary/20"
          : ""
      }`}
    >
      {plan.highlighted && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1">
          Populaire
        </Badge>
      )}

      <CardHeader className="pb-4 pt-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-bold">{plan.name}</h3>
        <p className="text-sm text-muted-foreground">{plan.tagline}</p>
      </CardHeader>

      <CardContent className="flex-1 space-y-6">
        <div className="text-center">
          {discount > 0 && (
            <p className="text-sm text-muted-foreground line-through">
              {formatPrice(plan.basePrice)}
            </p>
          )}
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-foreground">
              {formatPrice(discountedPrice)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">par logement / mois</p>
        </div>

        <ul className="space-y-2.5">
          {plan.features.map((feature) => (
            <li key={feature.name} className="flex items-start gap-2.5">
              {feature.included ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
              )}
              <span
                className={`text-sm ${
                  feature.included
                    ? "text-foreground"
                    : "text-muted-foreground/50 line-through"
                }`}
              >
                {feature.name}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 pt-4">
        <Link
          href="#"
          className={buttonVariants({
            variant: plan.highlighted ? "default" : "outline",
            className: "w-full",
          })}
        >
          S&apos;abonner
        </Link>
        <Link
          href={`/plans/${plan.slug}`}
          className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          En savoir plus
        </Link>
      </CardFooter>
    </Card>
  );
}
