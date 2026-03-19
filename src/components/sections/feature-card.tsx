import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  image?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  bgColor,
}: FeatureCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-border/50 bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border/80 hover:shadow-[0_8px_30px_-8px] hover:shadow-foreground/8">
      {/* Top accent line on hover */}
      <div className="absolute inset-x-6 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div
        className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${bgColor} transition-transform duration-300 group-hover:scale-105`}
      >
        <Icon className={`h-5 w-5 ${color}`} />
      </div>

      <h3 className="mb-2 text-base font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
