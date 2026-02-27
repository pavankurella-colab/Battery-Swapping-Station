import React from "react";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Shield, Eye } from "lucide-react";
import MetricCard from "@/components/MetricCard";

const AdminSecurity = () => {
  const { swaps, batteries, users } = useData();

  // Frequent swappers
  const userSwapCounts = users
    .filter((u) => u.role === "customer")
    .map((u) => ({
      ...u,
      swapCount: swaps.filter((s) => s.userId === u.id).length,
    }))
    .filter((u) => u.swapCount > 1)
    .sort((a, b) => b.swapCount - a.swapCount);

  // Health anomalies
  const lowHealthBatteries = batteries.filter((b) => b.health < 50 && b.status !== "Damaged");

  // Rapid degradation (high swaps + low health)
  const suspiciousBatteries = batteries.filter((b) => b.totalSwaps > 20 && b.health < 60);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Security & Anti-Theft</h1>
        <p className="text-muted-foreground text-sm">Suspicious activity monitoring</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Frequent Swappers" value={userSwapCounts.length} icon={Eye} variant={userSwapCounts.length > 0 ? "warning" : "default"} />
        <MetricCard title="Health Anomalies" value={lowHealthBatteries.length} icon={AlertTriangle} variant={lowHealthBatteries.length > 0 ? "critical" : "default"} />
        <MetricCard title="Suspicious Batteries" value={suspiciousBatteries.length} icon={Shield} variant={suspiciousBatteries.length > 0 ? "warning" : "default"} />
      </div>

      <Card className="shadow-card border-warning/30">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Eye className="h-5 w-5 text-warning" /> Frequent Swap Users
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-4">Users with unusually high swap frequency may indicate abuse or theft attempts.</p>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Swap Count</TableHead>
                <TableHead>Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userSwapCounts.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium text-sm">{u.name}</TableCell>
                  <TableCell className="text-sm">{u.email}</TableCell>
                  <TableCell className="text-sm">{u.swapCount}</TableCell>
                  <TableCell>
                    <StatusBadge status={u.swapCount > 5 ? "Critical" : u.swapCount > 3 ? "Pending" : "Active"} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-card border-critical/30">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-critical" /> Battery Health Anomalies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-4">Batteries with low health that are still in use may indicate tampering or defects.</p>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Battery ID</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Swaps</TableHead>
                <TableHead>Flag</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lowHealthBatteries.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm">{b.id}</TableCell>
                  <TableCell className="text-sm">{b.health}%</TableCell>
                  <TableCell className="text-sm">{Math.round(b.charge)}%</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                  <TableCell className="text-sm">{b.totalSwaps}</TableCell>
                  <TableCell><StatusBadge status={b.health < 35 ? "Critical" : "Pending"} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSecurity;
