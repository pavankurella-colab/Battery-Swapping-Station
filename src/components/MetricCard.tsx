import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  variant?: "default" | "primary" | "success" | "warning" | "critical";
}

const variantStyles = {
  default: "bg-card shadow-card",
  primary: "gradient-primary text-primary-foreground",
  success: "bg-success/10 border-success/20",
  warning: "bg-warning/10 border-warning/20",
  critical: "bg-critical/10 border-critical/20",
};

const iconStyles = {
  default: "bg-primary/10 text-primary",
  primary: "bg-primary-foreground/20 text-primary-foreground",
  success: "bg-success/20 text-success",
  warning: "bg-warning/20 text-warning",
  critical: "bg-critical/20 text-critical",
};

const MetricCard = ({ title, value, subtitle, icon: Icon, trend, variant = "default" }: MetricCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("rounded-xl border p-5 transition-all hover:shadow-elevated", variantStyles[variant])}
  >
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <p className={cn("text-xs font-medium uppercase tracking-wider", variant === "primary" ? "text-primary-foreground/70" : "text-muted-foreground")}>{title}</p>
        <p className={cn("text-2xl font-display font-bold", variant === "primary" ? "text-primary-foreground" : "text-foreground")}>{value}</p>
        {subtitle && <p className={cn("text-xs", variant === "primary" ? "text-primary-foreground/60" : "text-muted-foreground")}>{subtitle}</p>}
        {trend && (
          <p className={cn("text-xs font-medium", trend.positive ? "text-success" : "text-critical")}>
            {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </p>
        )}
      </div>
      <div className={cn("p-2.5 rounded-lg", iconStyles[variant])}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </motion.div>
);

export default MetricCard;
