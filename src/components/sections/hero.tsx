"use client";

import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const TRUST_ITEMS = ["Actif 24h/24", "Prêt en 2 min", "Sans engagement"];

const STATS = [
  { value: "+500", label: "logements gérés" },
  { value: "2 min", label: "pour démarrer" },
  { value: "98%", label: "satisfaction" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background mesh */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-[10%] h-[520px] w-[520px] rounded-full bg-primary/6 blur-[130px]" />
        <div className="absolute top-[40%] right-[5%] h-[380px] w-[380px] rounded-full bg-accent/5 blur-[110px]" />
        <div className="absolute bottom-0 left-[35%] h-[300px] w-[300px] rounded-full bg-primary/4 blur-[100px]" />
      </div>

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(oklch(0.50 0.14 68) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">

          {/* ── Left copy ── */}
          <div className="flex flex-col">
            {/* Badge */}
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase">
              <Sparkles className="h-3 w-3" />
              Concierge IA · Locations courte durée
            </div>

            {/* Headline */}
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Votre concierge IA,{" "}
              <br className="hidden sm:block" />
              <span className="relative">
                <span className="relative z-10 text-primary">disponible 24h/24</span>
                <span
                  className="absolute -bottom-1 left-0 z-0 h-[6px] w-full rounded-full bg-primary/15"
                  aria-hidden
                />
              </span>
            </h1>

            <p className="mt-6 max-w-[480px] text-lg leading-relaxed text-muted-foreground">
              Alfred répond instantanément à vos voyageurs sur{" "}
              <span className="font-medium text-foreground">WhatsApp, Messenger, Telegram et SMS</span>.
              Vous restez toujours aux commandes.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#tarifs"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "group rounded-full bg-foreground px-7 font-semibold text-background shadow-none hover:bg-foreground/85 transition-all duration-200",
                })}
              >
                Démarrer gratuitement
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#fonctionnalites"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "rounded-full border-border/60 px-7 font-medium text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-all duration-200",
                })}
              >
                Voir les fonctionnalités
              </Link>
            </div>

            {/* Trust signals */}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              {TRUST_ITEMS.map((label) => (
                <div key={label} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {label}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-border/30 pt-8">
              {STATS.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-display text-2xl font-bold text-foreground">{stat.value}</span>
                  <span className="mt-0.5 text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right visual ── */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            {/* Glow */}
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-3xl" />

            {/* Floating pill badges */}
            <div className="animate-float-delayed absolute -right-4 top-12 z-20 hidden lg:flex items-center gap-2 rounded-full border border-border/70 bg-background/95 px-4 py-2 shadow-lg backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-foreground">Répondu en 2s</span>
            </div>
            <div className="animate-float absolute -left-4 bottom-20 z-20 hidden lg:flex items-center gap-2 rounded-full border border-border/70 bg-background/95 px-4 py-2 shadow-lg backdrop-blur-sm">
              <span className="text-sm">⭐</span>
              <span className="text-xs font-semibold text-foreground">4.9/5 voyageurs</span>
            </div>

            {/* Hero image card */}
            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-border/40 shadow-[0_20px_80px_-12px] shadow-foreground/10">
              <Image
                src="/images/alfred-hero.png"
                alt="Voyageur communiquant avec Alfred, le concierge IA"
                width={680}
                height={680}
                className="w-full object-cover"
                priority
              />
              {/* Bottom gradient overlay with mini chat UI */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent px-5 pb-5 pt-14">
                <div className="flex items-center gap-3 rounded-2xl border border-border/50 bg-background/90 px-4 py-3 shadow-sm backdrop-blur-sm">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <span className="text-sm font-bold">A</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">Alfred · Maintenant</p>
                    <p className="truncate text-xs text-muted-foreground">Le Wi-Fi est « MaisonDuLac2024 » 🏠</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {[0, 150, 300].map((d) => (
                      <span
                        key={d}
                        className="inline-block h-1.5 w-1.5 rounded-full bg-primary/50 animate-bounce"
                        style={{ animationDelay: `${d}ms` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
