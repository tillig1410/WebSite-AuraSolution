"use client";

import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { getDiscountPercent } from "@/lib/pricing-utils";

interface PropertySliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function PropertySlider({ value, onChange }: PropertySliderProps) {
  const discount = getDiscountPercent(value);

  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      <div className="flex items-center justify-center gap-3">
        <span className="text-2xl font-bold text-foreground">
          {value >= 20 ? "20+" : value}
        </span>
        <span className="text-muted-foreground">
          {value === 1 ? "logement" : "logements"}
        </span>
        {discount > 0 && (
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            -{discount}%
          </Badge>
        )}
      </div>

      <Slider
        value={[value]}
        onValueChange={(val) => onChange(Array.isArray(val) ? val[0] : val)}
        min={1}
        max={20}
        step={1}
        aria-label="Nombre de logements"
        className="cursor-pointer"
      />

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>1</span>
        <span>5</span>
        <span>10</span>
        <span>20+</span>
      </div>
    </div>
  );
}
