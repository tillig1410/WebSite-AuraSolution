import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="relative bg-card/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Démarrage
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Opérationnel en 3 étapes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Aucune configuration complexe. Alfred est prêt à répondre à vos voyageurs en moins de 2 minutes.
          </p>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-3">
          {/* Dashed connector line (desktop only) */}
          <div className="absolute left-1/3 right-1/3 top-10 hidden h-px border-t-2 border-dashed border-border/40 lg:block" style={{ left: "calc(33.33% + 3rem)", right: "calc(33.33% + 3rem)" }} />

          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative flex flex-col items-center rounded-2xl border border-border/50 bg-card/60 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-xl"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Gradient top on hover */}
                <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Step number */}
                <p className="mb-4 select-none text-6xl font-bold text-primary/10">
                  {step.number}
                </p>

                {/* Icon */}
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/5 bg-primary/15 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
