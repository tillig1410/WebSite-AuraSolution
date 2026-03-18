import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import Image from "next/image";

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="relative bg-card/30 py-20 sm:py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center lg:text-left lg:max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Démarrage
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Opérationnel en 3 étapes
          </h2>
          <p className="mx-auto mt-4 text-lg text-muted-foreground lg:mx-0">
            Aucune configuration complexe. Alfred est prêt à répondre à vos voyageurs en moins de 2 minutes.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: Steps List */}
          <div className="relative flex flex-col gap-8">
            {/* Dashed line connecting steps - hidden on mobile */}
            <div className="absolute left-[27px] top-10 bottom-10 w-px border-l-2 border-dashed border-border/40 hidden sm:block z-0" />
            
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group relative flex gap-6 z-10"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Step Icon / Number box */}
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border/50 bg-background shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-primary/50 group-hover:shadow-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col pt-1">
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-bold text-primary/40">
                        {step.number}
                      </p>
                      <h3 className="text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Illustration */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Soft glow behind image */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 to-primary/20 blur-2xl" />
            
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[600px] w-full overflow-hidden rounded-[2rem] border border-border/50 shadow-2xl bg-card">
              <Image
                src="/images/how-it-works.png"
                alt="Comment ca marche"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
