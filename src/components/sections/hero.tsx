"use client";

import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { Bot, ArrowRight, Sparkles } from "lucide-react";
import { ChatSimulation } from "@/components/ui/chat-simulation";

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

          {/* Right — Visuals */}
          <div className="animate-float relative mx-auto w-full max-w-lg lg:max-w-none lg:pl-12 lg:pr-4 py-6">
            {/* Floating badges moved to the right */}
            <div className="animate-float-delayed absolute -right-12 top-20 z-30 hidden rounded-xl border border-border bg-background px-4 py-3 shadow-lg lg:block xl:-right-16 xl:top-24">
              <p className="text-sm font-semibold text-emerald-600">⚡ Répondu en 2s</p>
            </div>
            <div className="animate-float-delayed absolute -right-10 bottom-16 z-30 hidden rounded-xl border border-border bg-background px-4 py-3 shadow-lg lg:block xl:-right-14 xl:bottom-12">
              <p className="text-sm font-semibold text-primary">⭐ 4.9/5 voyageurs</p>
            </div>

            {/* Glow ring behind image */}
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-accent/15 blur-2xl z-0" />

            {/* Main Hero image */}
            <div className="relative z-10 overflow-hidden rounded-3xl border border-border/50 shadow-2xl">
              <Image
                src="/images/alfred-hero.png"
                alt="Voyageur communiquant avec Alfred"
                width={600}
                height={600}
                className="w-full object-cover"
                priority
              />
            </div>

            {/* Overlaid Chat Simulation (Moved to left, restored size) */}
            <div className="absolute -bottom-10 -left-2 sm:-bottom-16 sm:-left-8 md:-left-12 lg:-left-20 z-40 origin-bottom-left scale-[0.65] sm:scale-75 md:scale-90 lg:scale-[0.85] xl:scale-95 drop-shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <ChatSimulation />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
