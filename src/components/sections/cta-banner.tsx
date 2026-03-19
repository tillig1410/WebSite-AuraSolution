"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
      {/* Ambient light effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[15%] top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-primary/25 blur-[100px]" />
        <div className="absolute right-[15%] top-1/2 h-[250px] w-[250px] -translate-y-1/2 rounded-full bg-accent/20 blur-[80px]" />
      </div>

      {/* Subtle dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(oklch(0.99 0.004 75) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Démarrez maintenant
        </p>

        <h2 className="font-display text-4xl font-bold tracking-tight text-background sm:text-5xl lg:text-6xl">
          Prêt à libérer{" "}
          <span className="text-primary">votre temps ?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-background/60">
          Configurez Alfred en moins de 2 minutes et automatisez vos
          réponses dès aujourd&apos;hui. Sans engagement.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/#tarifs"
            className={buttonVariants({
              size: "lg",
              className:
                "group rounded-full bg-background px-8 font-semibold text-foreground shadow-none hover:bg-background/90 transition-all duration-200",
            })}
          >
            Commencer gratuitement
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className={buttonVariants({
              variant: "ghost",
              size: "lg",
              className:
                "rounded-full px-8 font-medium text-background/70 hover:bg-background/10 hover:text-background transition-all duration-200",
            })}
          >
            Parler à l&apos;équipe
          </Link>
        </div>

        <p className="mt-5 text-sm text-background/40">
          Essai gratuit 14 jours · Pas de carte de crédit · Annulation à tout moment
        </p>

        {/* Social proof avatars */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {["M", "T", "S", "A", "L"].map((initial, i) => (
              <div
                key={i}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground bg-background/10 text-xs font-bold text-background"
              >
                {initial}
              </div>
            ))}
          </div>
          <p className="text-sm text-background/50">
            Rejoignez <span className="font-semibold text-background/80">+500</span> propriétaires
          </p>
        </div>
      </div>
    </section>
  );
}
