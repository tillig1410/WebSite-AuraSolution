import { TESTIMONIALS } from "@/lib/constants";
import { Star, Quote } from "lucide-react";

const STATS = [
  { value: "+500", label: "logements gérés" },
  { value: "98%", label: "satisfaction voyageurs" },
  { value: "24h/24", label: "disponible" },
  { value: "< 3s", label: "temps de réponse" },
];

const AVATAR_COLORS = [
  "bg-primary/15 text-primary",
  "bg-accent/15 text-accent",
  "bg-emerald-500/15 text-emerald-600",
];

export function SocialProof() {
  return (
    <section className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Stats row */}
        <div className="mb-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center rounded-2xl border border-border/50 bg-muted/30 py-7 px-4 text-center"
            >
              <p className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Témoignages
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ils font confiance à Alfred
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <div
              key={testimonial.author}
              className="group relative flex flex-col rounded-2xl border border-border/50 bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border/80 hover:shadow-[0_8px_30px_-8px] hover:shadow-foreground/8"
            >
              {/* Quote icon */}
              <Quote className="mb-4 h-6 w-6 text-primary/20" />

              {/* Stars */}
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote text */}
              <p className="flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-border/30 pt-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}
                >
                  {testimonial.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
