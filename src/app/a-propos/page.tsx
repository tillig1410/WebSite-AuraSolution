import type { Metadata } from "next";
import { Heart, Lightbulb, Shield, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l’histoire d’Alfred, l’agent IA qui révolutionne la gestion des locations courte durée.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Nous utilisons les dernières avancées en IA pour offrir une expérience fluide et intelligente.",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
  },
  {
    icon: Shield,
    title: "Transparence",
    description:
      "Le propriétaire reste toujours aux commandes. Alfred agit, mais ne décide jamais seul.",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    icon: Heart,
    title: "Simplicité",
    description:
      "Zéro configuration, prise en main immédiate. Alfred s’adapte à vous, pas l’inverse.",
    color: "text-rose-500",
    bgColor: "bg-rose-100",
  },
  {
    icon: Users,
    title: "Proximité",
    description:
      "Une équipe à l’écoute, un support réactif et une communauté de propriétaires engagés.",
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
            À propos d&apos;Alfred
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Né de la frustration des propriétaires face aux messages répétitifs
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
              Chaque propriétaire de location courte durée connaît ce scénario :
              il est 23h, un voyageur demande le code Wi-Fi. Puis un autre
              veut savoir où sont les serviettes. Puis un troisième signale un
              problème avec la machine à laver.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Alfred est né pour résoudre ce problème. Pas en remplaçant le
              propriétaire, mais en le libérant des tâches répétitives. Alfred
              répond aux questions courantes, guide les voyageurs pas à pas,
              et alerte le propriétaire uniquement quand c’est nécessaire.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Notre mission : rendre la gestion locative plus sereine, plus
              efficace et plus humaine — grâce à l’IA.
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
