import type { Metadata } from "next";
import { Heart, Lightbulb, Shield, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "\u00c0 propos",
  description:
    "D\u00e9couvrez l\u2019histoire d\u2019Alfred, l\u2019agent IA qui r\u00e9volutionne la gestion des locations courte dur\u00e9e.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Nous utilisons les derni\u00e8res avanc\u00e9es en IA pour offrir une exp\u00e9rience fluide et intelligente.",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
  },
  {
    icon: Shield,
    title: "Transparence",
    description:
      "Le propri\u00e9taire reste toujours aux commandes. Alfred agit, mais ne d\u00e9cide jamais seul.",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    icon: Heart,
    title: "Simplicit\u00e9",
    description:
      "Z\u00e9ro configuration, prise en main imm\u00e9diate. Alfred s\u2019adapte \u00e0 vous, pas l\u2019inverse.",
    color: "text-rose-500",
    bgColor: "bg-rose-100",
  },
  {
    icon: Users,
    title: "Proximit\u00e9",
    description:
      "Une \u00e9quipe \u00e0 l\u2019\u00e9coute, un support r\u00e9actif et une communaut\u00e9 de propri\u00e9taires engag\u00e9s.",
    color: "text-green-500",
    bgColor: "bg-green-100",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-white via-violet-50/40 to-blue-50/40 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            \u00c0 propos d&apos;Alfred
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            N\u00e9 de la frustration des propri\u00e9taires face aux messages r\u00e9p\u00e9titifs
            et aux urgences nocturnes.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg mx-auto max-w-none">
            <h2 className="text-2xl font-bold text-foreground">
              Pourquoi Alfred ?
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Chaque propri\u00e9taire de location courte dur\u00e9e conna\u00eet ce sc\u00e9nario :
              il est 23h, un voyageur demande le code Wi-Fi. Puis un autre
              veut savoir o\u00f9 sont les serviettes. Puis un troisi\u00e8me signale un
              probl\u00e8me avec la machine \u00e0 laver.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Alfred est n\u00e9 pour r\u00e9soudre ce probl\u00e8me. Pas en rempla\u00e7ant le
              propri\u00e9taire, mais en le lib\u00e9rant des t\u00e2ches r\u00e9p\u00e9titives. Alfred
              r\u00e9pond aux questions courantes, guide les voyageurs pas \u00e0 pas,
              et alerte le propri\u00e9taire uniquement quand c\u2019est n\u00e9cessaire.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Notre mission : rendre la gestion locative plus sereine, plus
              efficace et plus humaine \u2014 gr\u00e2ce \u00e0 l\u2019IA.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-2xl font-bold text-foreground">
            Nos valeurs
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="border bg-white">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${value.bgColor}`}
                    >
                      <Icon className={`h-6 w-6 ${value.color}`} />
                    </div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
