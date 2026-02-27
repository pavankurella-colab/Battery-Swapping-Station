import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import MetricCard from "@/components/MetricCard";
import StatusBadge from "@/components/StatusBadge";
import BatteryGauge from "@/components/BatteryGauge";
import { Battery, ArrowLeftRight, CreditCard, MapPin, Zap, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { toast } from "sonner";

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { batteries, swaps, billing, notifications, stations, requestSwap } = useData();
  const [swapDialogOpen, setSwapDialogOpen] = useState(false);

  if (!user) return null;

  const myBattery = batteries.find((b) => b.assignedUserId === user.id);
  const myStation = stations.find((s) => s.id === user.stationId);
  const mySwaps = swaps.filter((s) => s.userId === user.id);
  const myBilling = billing.filter((b) => b.userId === user.id);
  const myNotifs = notifications.filter((n) => n.userId === user.id);
  const availableBatteries = batteries.filter((b) => b.stationId === user.stationId && b.status === "Available");

  const chargeStatus = !myBattery ? "No Battery" : myBattery.charge > 60 ? "Active" : myBattery.charge > 25 ? "Low" : "Critical";

  const handleSwapRequest = (batteryId: string) => {
    if (!user.stationId) return;
    const success = requestSwap(user.id, user.stationId, batteryId);
    if (success) {
      toast.success("Swap request submitted! Waiting for approval.");
      setSwapDialogOpen(false);
    } else {
      toast.error("Swap request failed.");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Welcome, {user.name}</h1>
        <p className="text-muted-foreground text-sm">Your EV battery dashboard</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Battery Status" value={chargeStatus} subtitle={myBattery ? `ID: ${myBattery.id}` : "Not assigned"} icon={Battery} variant={chargeStatus === "Critical" ? "critical" : chargeStatus === "Low" ? "warning" : "default"} />
        <MetricCard title="Total Swaps" value={mySwaps.length} icon={ArrowLeftRight} />
        <MetricCard title="Current Station" value={myStation?.name || "N/A"} subtitle={myStation?.location} icon={MapPin} />
        <MetricCard title="Total Spent" value={`$${myBilling.reduce((a, b) => a + b.amount, 0).toFixed(2)}`} icon={CreditCard} />
      </div>

      {/* Battery + Swap Request */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Current Battery</CardTitle></CardHeader>
          <CardContent>
            {myBattery ? (
              <div className="flex items-center gap-8">
                <BatteryGauge charge={myBattery.charge} health={myBattery.health} size="lg" />
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">ID:</span> {myBattery.id}</p>
                  <p><span className="text-muted-foreground">Health:</span> {myBattery.health}%</p>
                  <p><span className="text-muted-foreground">Charge:</span> {Math.round(myBattery.charge)}%</p>
                  <StatusBadge status={myBattery.charge > 60 ? "Active" : myBattery.charge > 25 ? "Low" : "Critical"} />
                  <p className="text-xs text-muted-foreground">Installed: {myBattery.installTime ? new Date(myBattery.installTime).toLocaleDateString() : "N/A"}</p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">No battery assigned</p>
            )}
            <Dialog open={swapDialogOpen} onOpenChange={setSwapDialogOpen}>
              <DialogTrigger asChild>
                <Button className="mt-4 w-full gradient-primary text-primary-foreground hover:opacity-90">
                  <Zap className="mr-2 h-4 w-4" /> Request Battery Swap
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">Available Batteries at {myStation?.name}</DialogTitle></DialogHeader>
                {availableBatteries.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No batteries available right now.</p>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-auto">
                    {availableBatteries.map((b) => (
                      <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <BatteryGauge charge={b.charge} health={b.health} size="sm" />
                          <div>
                            <p className="font-medium text-sm">{b.id}</p>
                            <p className="text-xs text-muted-foreground">Health: {b.health}% | Swaps: {b.totalSwaps}</p>
                          </div>
                        </div>
                        <Button size="sm" onClick={() => handleSwapRequest(b.id)}>Select</Button>
                      </div>
                    ))}
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {myNotifs.slice(0, 5).map((n) => (
              <div key={n.id} className={`p-3 rounded-lg border text-sm ${n.readStatus ? "opacity-60" : "bg-primary/5 border-primary/20"}`}>
                <div className="flex items-start gap-2">
                  <Bell className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <div>
                    <p>{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(n.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Swap History */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Swap History</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Old Battery</TableHead>
                <TableHead>New Battery</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mySwaps.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="text-sm">{new Date(s.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell className="text-sm">{s.oldBatteryId} ({s.oldHealth}% / {s.oldCharge}%)</TableCell>
                  <TableCell className="text-sm">{s.newBatteryId} ({s.newHealth}% / {s.newCharge}%)</TableCell>
                  <TableCell><StatusBadge status={s.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Billing */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Billing History</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myBilling.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="text-sm font-mono">{b.invoiceId}</TableCell>
                  <TableCell className="text-sm">{new Date(b.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell className="text-sm">${b.amount.toFixed(2)}</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerDashboard;
