import type { Plan } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface PlanHeroProps {
  plan: Plan;
}

export function PlanHero({ plan }: PlanHeroProps) {
  const Icon = plan.icon;

  return (
    <section className="bg-gradient-to-br from-white via-violet-50/40 to-blue-50/40 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
          <Icon className="h-8 w-8 text-primary" />
        </div>

        {plan.highlighted && (
          <Badge className="mb-4 bg-primary px-4 py-1">Populaire</Badge>
        )}

        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Plan {plan.name}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{plan.tagline}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Id\u00e9al pour : {plan.target}
        </p>
      </div>
    </section>
  );
}
