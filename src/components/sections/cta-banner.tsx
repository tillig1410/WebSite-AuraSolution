"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute right-1/4 top-1/2 h-[300px] w-[300px] -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />
      </div>

      {/* Inner frame */}
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-primary/20 bg-gradient-to-b from-card/80 to-card/40 px-8 py-14 text-center shadow-2xl shadow-primary/10 backdrop-blur-sm sm:px-16">
          {/* Top line */}
          <div className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 max-w-sm rounded-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Démarrez en 2 minutes
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Prêt à libérer{" "}
            <span className="bg-gradient-to-r from-primary via-amber-300 to-primary bg-clip-text text-transparent">
              votre temps ?
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Configurez Alfred en moins de 2 minutes et automatisez vos
            réponses dès aujourd&apos;hui. Sans engagement.
          </p>

          <Link
            href="/#tarifs"
            className={buttonVariants({
              size: "lg",
              className:
                "mt-8 gap-2 bg-primary font-semibold text-primary-foreground shadow-xl shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/35",
            })}
          >
            Commencer maintenant
            <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="mt-4 text-sm text-muted-foreground">
            Essai gratuit 14 jours · Pas de carte de crédit · Annulation à tout moment
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              {["M", "T", "S", "A"].map((initial, i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary/20 text-xs font-bold text-primary"
                >
                  {initial}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Rejoignez +500 propriétaires</p>
          </div>
        </div>
      </div>
    </section>
  );
}
