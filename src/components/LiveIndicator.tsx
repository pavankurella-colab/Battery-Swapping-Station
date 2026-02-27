import React, { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const LiveIndicator = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setLastUpdated(new Date());
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
        Live
      </span>
      <span>·</span>
      <span>Updated {lastUpdated.toLocaleTimeString()}</span>
      <span>·</span>
      <span className="flex items-center gap-1">
        <RefreshCw className={cn("h-3 w-3", countdown <= 2 && "animate-spin")} />
        {countdown}s
      </span>
    </div>
  );
};

export default LiveIndicator;
