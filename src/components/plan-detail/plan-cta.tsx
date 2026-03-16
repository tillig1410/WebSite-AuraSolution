"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { Plan } from "@/lib/types";
import { formatPrice } from "@/lib/pricing-utils";

interface PlanCtaProps {
  plan: Plan;
}

export function PlanCta({ plan }: PlanCtaProps) {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">
          Pr\u00eat \u00e0 commencer avec le plan {plan.name} ?
        </h2>
        <p className="mt-3 text-muted-foreground">
          \u00c0 partir de{" "}
          <span className="font-semibold text-foreground">
            {formatPrice(plan.basePrice)}
          </span>{" "}
          par logement et par mois.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="#"
            className={buttonVariants({ size: "lg", className: "gap-2" })}
          >
            S&apos;abonner au plan {plan.name}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#tarifs"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Comparer les plans
          </Link>
        </div>
      </div>
    </section>
  );
}
