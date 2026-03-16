"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Bot, MessageCircle, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-violet-50/40 to-blue-50/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Bot className="h-4 w-4" />
              Agent IA pour locations courte dur\u00e9e
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Votre concierge IA,{" "}
              <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                disponible 24h/24
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Alfred r\u00e9pond instantan\u00e9ment \u00e0 vos voyageurs sur WhatsApp, Messenger,
              Telegram et SMS. Z\u00e9ro configuration, transparence totale. Vous
              restez aux commandes.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/#tarifs"
                className={buttonVariants({ size: "lg", className: "gap-2" })}
              >
                D\u00e9couvrir les tarifs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#fonctionnalites"
                className={buttonVariants({ variant: "outline", size: "lg", className: "gap-2" })}
              >
                <MessageCircle className="h-4 w-4" />
                Voir les fonctionnalit\u00e9s
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                Actif 24h/24
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                Pr\u00eat en 2 min
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                Sans engagement
              </div>
            </div>
          </div>

          {/* Mockup conversation */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rounded-3xl border bg-white p-6 shadow-2xl shadow-primary/10">
              <div className="mb-4 flex items-center gap-3 border-b pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Alfred</p>
                  <p className="text-xs text-green-500">En ligne</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-3 text-sm max-w-[80%]">
                  Bonjour ! Quel est le code Wi-Fi ?
                </div>
                <div className="ml-auto rounded-2xl rounded-tr-sm bg-primary p-3 text-sm text-white max-w-[80%]">
                  Le Wi-Fi est &laquo;&nbsp;MaisonDuLac2024&nbsp;&raquo;. Vous le trouverez aussi sur le frigo. Bon s\u00e9jour !
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-3 text-sm max-w-[80%]">
                  Merci ! O\u00f9 sont les serviettes ?
                </div>
                <div className="ml-auto rounded-2xl rounded-tr-sm bg-primary p-3 text-sm text-white max-w-[80%]">
                  Dans le placard de la salle de bain, \u00e9tag\u00e8re du haut. N&apos;h\u00e9sitez pas si vous avez d&apos;autres questions !
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-full border bg-slate-50 px-4 py-2 text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4" />
                R\u00e9ponse automatique en 3s...
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
