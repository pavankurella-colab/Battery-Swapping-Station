import React from "react";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import BatteryGauge from "@/components/BatteryGauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const AdminBatteries = () => {
  const { batteries, stations } = useData();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Battery Lifecycle</h1>
        <p className="text-muted-foreground text-sm">Track all {batteries.length} batteries across the network</p>
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Visual</TableHead>
                <TableHead>Station</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Swaps</TableHead>
                <TableHead>Assigned User</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batteries.map((b) => {
                const station = stations.find((s) => s.id === b.stationId);
                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-mono text-sm font-medium">{b.id}</TableCell>
                    <TableCell><BatteryGauge charge={b.charge} health={b.health} size="sm" /></TableCell>
                    <TableCell className="text-sm">{station?.name || b.stationId}</TableCell>
                    <TableCell className="text-sm">{b.health}%</TableCell>
                    <TableCell className="text-sm">{Math.round(b.charge)}%</TableCell>
                    <TableCell><StatusBadge status={b.status} /></TableCell>
                    <TableCell className="text-sm">{b.totalSwaps}</TableCell>
                    <TableCell className="text-sm">{b.assignedUserId || "—"}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminBatteries;
