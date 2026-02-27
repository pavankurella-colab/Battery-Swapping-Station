import React from "react";
import { cn } from "@/lib/utils";

interface BatteryGaugeProps {
  charge: number;
  health: number;
  size?: "sm" | "md" | "lg";
}

const BatteryGauge = ({ charge, health, size = "md" }: BatteryGaugeProps) => {
  const chargeColor = charge > 60 ? "bg-success" : charge > 25 ? "bg-warning" : "bg-critical";
  const sizeClasses = { sm: "w-10 h-5", md: "w-16 h-8", lg: "w-24 h-12" };
  const textSize = { sm: "text-[8px]", md: "text-[10px]", lg: "text-sm" };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn("relative rounded-sm border-2 border-foreground/20 overflow-hidden", sizeClasses[size])}>
        <div className={cn("absolute inset-0.5 rounded-[1px] transition-all duration-1000", chargeColor)} style={{ width: `${charge}%` }} />
        <span className={cn("absolute inset-0 flex items-center justify-center font-bold text-foreground mix-blend-difference", textSize[size])}>
          {Math.round(charge)}%
        </span>
        {/* Battery tip */}
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-2 bg-foreground/20 rounded-r-sm" />
      </div>
      <span className={cn("text-muted-foreground", textSize[size])}>Health: {health}%</span>
    </div>
  );
};

export default BatteryGauge;
