import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import BatteryGauge from "@/components/BatteryGauge";
import StatusBadge from "@/components/StatusBadge";
import MetricCard from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Battery, Lock, Unlock, Trash2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const StationInventory = () => {
  const { user } = useAuth();
  const { batteries } = useData();
  if (!user) return null;

  const stationBatteries = batteries.filter((b) => b.stationId === user.stationId);
  const available = stationBatteries.filter((b) => b.status === "Available").length;
  const active = stationBatteries.filter((b) => b.status === "Active").length;
  const damaged = stationBatteries.filter((b) => b.status === "Damaged").length;
  const locked = stationBatteries.filter((b) => b.status === "Locked").length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Battery Inventory</h1>
        <p className="text-muted-foreground text-sm">Manage your station's batteries</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Available" value={available} icon={Battery} variant="success" />
        <MetricCard title="Active" value={active} icon={Battery} variant="primary" />
        <MetricCard title="Locked" value={locked} icon={Lock} variant="warning" />
        <MetricCard title="Damaged" value={damaged} icon={AlertTriangle} variant="critical" />
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-lg">All Batteries</CardTitle>
            <Button size="sm" className="gradient-primary text-primary-foreground hover:opacity-90" onClick={() => toast.info("Add battery feature coming with Cloud integration")}>
              + Add Battery
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Visual</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Swaps</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stationBatteries.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm font-medium">{b.id}</TableCell>
                  <TableCell><BatteryGauge charge={b.charge} health={b.health} size="sm" /></TableCell>
                  <TableCell className="text-sm">{b.health}%</TableCell>
                  <TableCell className="text-sm">{Math.round(b.charge)}%</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                  <TableCell className="text-sm">{b.totalSwaps}</TableCell>
                  <TableCell className="text-sm">{b.assignedUserId || "—"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" title={b.status === "Locked" ? "Unlock" : "Lock"} onClick={() => toast.info("Lock/unlock coming with Cloud")}>
                        {b.status === "Locked" ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-critical hover:text-critical" title="Mark damaged" onClick={() => toast.info("Coming with Cloud")}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default StationInventory;
