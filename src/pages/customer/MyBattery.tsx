import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import BatteryGauge from "@/components/BatteryGauge";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Battery, Clock, Activity, Zap } from "lucide-react";
import MetricCard from "@/components/MetricCard";

const MyBattery = () => {
  const { user } = useAuth();
  const { batteries } = useData();
  if (!user) return null;

  const myBattery = batteries.find((b) => b.assignedUserId === user.id);
  const chargeStatus = !myBattery ? "No Battery" : myBattery.charge > 60 ? "Active" : myBattery.charge > 25 ? "Low" : "Critical";

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">My Battery</h1>
        <p className="text-muted-foreground text-sm">Real-time battery monitoring</p>
      </div>

      {myBattery ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MetricCard title="Charge Level" value={`${Math.round(myBattery.charge)}%`} icon={Zap} variant={chargeStatus === "Critical" ? "critical" : chargeStatus === "Low" ? "warning" : "success"} />
            <MetricCard title="Health" value={`${myBattery.health}%`} icon={Activity} />
            <MetricCard title="Total Swaps" value={myBattery.totalSwaps} icon={Battery} />
          </div>

          <Card className="shadow-card">
            <CardHeader><CardTitle className="font-display text-lg">Battery Details</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-10">
                <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                  <BatteryGauge charge={myBattery.charge} health={myBattery.health} size="lg" />
                </motion.div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm flex-1">
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Battery ID</p>
                    <p className="font-mono font-semibold">{myBattery.id}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Status</p>
                    <StatusBadge status={chargeStatus} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Station</p>
                    <p className="font-medium">{myBattery.stationId}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Install Time</p>
                    <p className="font-medium">{myBattery.installTime ? new Date(myBattery.installTime).toLocaleString() : "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Health</p>
                    <div className="w-full bg-muted rounded-full h-2 mt-1">
                      <div className="bg-success h-2 rounded-full transition-all" style={{ width: `${myBattery.health}%` }} />
                    </div>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Charge</p>
                    <div className="w-full bg-muted rounded-full h-2 mt-1">
                      <div className={`h-2 rounded-full transition-all duration-1000 ${myBattery.charge > 60 ? "bg-success" : myBattery.charge > 25 ? "bg-warning" : "bg-critical"}`} style={{ width: `${myBattery.charge}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader><CardTitle className="font-display text-lg flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> Live Drain Simulation</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Battery charge is being simulated in real-time. The charge decreases every few seconds to mimic real EV usage.
                When charge drops below 25%, the status changes to <span className="text-critical font-medium">Critical</span>.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
                <span className="text-xs text-muted-foreground">Live monitoring active</span>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card className="shadow-card">
          <CardContent className="py-12 text-center">
            <Battery className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-lg font-medium">No Battery Assigned</p>
            <p className="text-muted-foreground text-sm mt-1">Visit Nearby Stations to request a battery swap.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyBattery;
