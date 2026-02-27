import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  Available: { bg: "bg-success/10", text: "text-success", dot: "bg-success" },
  Active: { bg: "bg-info/10", text: "text-info", dot: "bg-info" },
  Locked: { bg: "bg-warning/10", text: "text-warning", dot: "bg-warning" },
  Damaged: { bg: "bg-critical/10", text: "text-critical", dot: "bg-critical" },
  Completed: { bg: "bg-success/10", text: "text-success", dot: "bg-success" },
  Pending: { bg: "bg-warning/10", text: "text-warning", dot: "bg-warning" },
  Rejected: { bg: "bg-critical/10", text: "text-critical", dot: "bg-critical" },
  Paid: { bg: "bg-success/10", text: "text-success", dot: "bg-success" },
  Unpaid: { bg: "bg-warning/10", text: "text-warning", dot: "bg-warning" },
};

const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config = statusConfig[status] || { bg: "bg-muted", text: "text-muted-foreground", dot: "bg-muted-foreground" };
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", config.bg, config.text, className)}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {status}
    </span>
  );
};

export default StatusBadge;
