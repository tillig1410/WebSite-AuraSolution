import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  bgColor,
}: FeatureCardProps) {
  return (
    <div className="group relative rounded-2xl border border-border/50 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:bg-card hover:shadow-xl">
      {/* Subtle gradient top edge on hover */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div
        className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 ${bgColor} shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
      >
        <Icon className={`h-6 w-6 ${color}`} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
