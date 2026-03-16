"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="bg-gradient-to-r from-primary to-violet-500 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Pr\u00eat \u00e0 automatiser votre gestion locative ?
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Configurez Alfred en moins de 2 minutes et lib\u00e9rez votre temps
          d\u00e8s aujourd&apos;hui.
        </p>
        <Link
          href="/#tarifs"
          className={buttonVariants({
            size: "lg",
            variant: "secondary",
            className: "mt-8 gap-2 text-primary",
          })}
        >
          Commencer maintenant
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
