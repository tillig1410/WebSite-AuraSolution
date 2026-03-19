import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="relative bg-muted/30 py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[400px] -translate-y-1/2 rounded-l-full bg-primary/4 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Démarrage
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Opérationnel en 3 étapes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Aucune configuration complexe. Alfred est prêt en moins de 2 minutes.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="relative flex flex-col gap-0">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === HOW_IT_WORKS_STEPS.length - 1;
              return (
                <div key={step.number} className="group relative flex gap-6">
                  {/* Connector line */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border/60 bg-background shadow-sm transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-md">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    {!isLast && (
                      <div className="mt-2 mb-2 w-px flex-1 border-l-2 border-dashed border-border/40 min-h-[32px]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`pb-${isLast ? "0" : "8"} pt-2 flex-1`}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-xs font-bold tabular-nums text-primary/50">
                        {step.number}
                      </span>
                      <h3 className="text-base font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground pb-6">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
