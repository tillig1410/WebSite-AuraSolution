import Image from "next/image";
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
  image,
}: FeatureCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/60 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:bg-card hover:shadow-xl flex flex-col h-full">
      {/* Subtle gradient top edge on hover */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />

      {/* Hero Image Section */}
      {image && (
        <div className="relative aspect-video w-full overflow-hidden border-b border-border/50 bg-background/50">
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent z-10" />
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div
          className={`mb-4 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 ${bgColor} shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
        >
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground flex-grow">
          {description}
        </p>
      </div>
    </div>
  );
}
