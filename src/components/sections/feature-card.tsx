import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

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
    <Card className="border bg-white transition-all hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="p-6">
        <div
          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${bgColor}`}
        >
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
