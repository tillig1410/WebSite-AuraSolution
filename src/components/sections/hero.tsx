"use client";

import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { Bot, ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Mesh gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute top-1/2 -right-20 h-[400px] w-[400px] rounded-full bg-accent/6 blur-[120px]" />
        <div className="absolute -bottom-20 left-1/3 h-[350px] w-[350px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.93 0.015 75) 1px, transparent 1px), linear-gradient(90deg, oklch(0.93 0.015 75) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — copy */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Agent IA pour locations courte durée
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Votre concierge IA,{" "}
              <span className="bg-gradient-to-r from-primary via-amber-300 to-primary bg-clip-text text-transparent">
                disponible 24h/24
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Alfred répond instantanément à vos voyageurs sur WhatsApp,
              Messenger, Telegram et SMS. Zéro configuration, transparence
              totale. Vous restez aux commandes.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/#tarifs"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "gap-2 bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-primary/30",
                })}
              >
                Découvrir les tarifs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#fonctionnalites"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "gap-2 border-border/50 text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
                })}
              >
                Voir les fonctionnalités
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              {[
                "Actif 24h/24",
                "Prêt en 2 min",
                "Sans engagement",
              ].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="animate-pulse-glow h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px] shadow-emerald-400/50" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/30 pt-6">
              {[
                { value: "+500", label: "logements gérés" },
                { value: "2 min", label: "pour démarrer" },
                { value: "98%", label: "satisfaction voyageurs" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  {i > 0 && <div className="hidden h-8 w-px bg-border/40 sm:block" />}
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — hero image */}
          <div className="animate-float relative mx-auto w-full max-w-lg">
            {/* Floating badges */}
            <div className="animate-float-delayed absolute -left-4 top-10 z-10 hidden rounded-xl border border-border bg-background px-3 py-2 shadow-lg lg:block">
              <p className="text-xs font-semibold text-emerald-600">⚡ Répondu en 2s</p>
            </div>
            <div className="animate-float-delayed absolute -bottom-4 right-4 z-10 hidden rounded-xl border border-border bg-background px-3 py-2 shadow-lg lg:block">
              <p className="text-xs font-semibold text-primary">⭐ 4.9/5 voyageurs</p>
            </div>

            {/* Glow ring behind image */}
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-accent/15 blur-2xl" />

            {/* Hero image */}
            <div className="relative overflow-hidden rounded-3xl border border-border/50 shadow-2xl">
              <Image
                src="/images/alfred-hero.png"
                alt="Voyageur communiquant avec Alfred, le concierge IA"
                width={600}
                height={600}
                className="w-full object-cover"
                priority
              />
              {/* Chat overlay at the bottom */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-4 pt-12">
                <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/90 px-4 py-3 shadow-lg backdrop-blur-sm">
                  <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 ring-2 ring-primary/30">
                    <Bot className="h-4 w-4 text-primary" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">Alfred répond instantanément</p>
                    <p className="truncate text-xs text-muted-foreground">Le Wi-Fi est « MaisonDuLac2024 »… 🏠</p>
                  </div>
                  <span className="flex gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
