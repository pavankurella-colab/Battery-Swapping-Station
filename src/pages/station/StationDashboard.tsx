import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import MetricCard from "@/components/MetricCard";
import StatusBadge from "@/components/StatusBadge";
import BatteryGauge from "@/components/BatteryGauge";
import { Battery, ArrowLeftRight, CreditCard, Users, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const StationDashboard = () => {
  const { user } = useAuth();
  const { batteries, swaps, billing, users, approveSwap, rejectSwap } = useData();

  if (!user) return null;

  const stationBatteries = batteries.filter((b) => b.stationId === user.stationId);
  const stationSwaps = swaps.filter((s) => s.stationId === user.stationId);
  const pendingSwaps = stationSwaps.filter((s) => s.status === "Pending");
  const stationCustomers = users.filter((u) => u.role === "customer" && u.stationId === user.stationId);
  const totalRevenue = billing.filter((b) => stationSwaps.some((s) => s.id === b.swapId)).reduce((a, b) => a + b.amount, 0);

  const handleApprove = (id: string) => { approveSwap(id); toast.success("Swap approved!"); };
  const handleReject = (id: string) => { rejectSwap(id); toast.info("Swap rejected."); };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Station Dashboard</h1>
        <p className="text-muted-foreground text-sm">Manage your battery station</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard title="Total Batteries" value={stationBatteries.length} icon={Battery} variant="primary" />
        <MetricCard title="Available" value={stationBatteries.filter((b) => b.status === "Available").length} icon={Battery} variant="success" />
        <MetricCard title="Active" value={stationBatteries.filter((b) => b.status === "Active").length} icon={Battery} />
        <MetricCard title="Total Swaps" value={stationSwaps.length} icon={ArrowLeftRight} />
        <MetricCard title="Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={CreditCard} trend={{ value: 12.5, positive: true }} />
      </div>

      {/* Pending Swaps */}
      {pendingSwaps.length > 0 && (
        <Card className="shadow-card border-warning/30">
          <CardHeader><CardTitle className="font-display text-lg text-warning">Pending Swap Requests ({pendingSwaps.length})</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Old Battery</TableHead>
                  <TableHead>New Battery</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingSwaps.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium text-sm">{s.userName}</TableCell>
                    <TableCell className="text-sm">{s.oldBatteryId}</TableCell>
                    <TableCell className="text-sm">{s.newBatteryId}</TableCell>
                    <TableCell className="text-sm">{new Date(s.timestamp).toLocaleString()}</TableCell>
                    <TableCell className="flex gap-2">
                      <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground" onClick={() => handleApprove(s.id)}>
                        <CheckCircle className="h-4 w-4 mr-1" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" className="text-critical border-critical/30 hover:bg-critical/10" onClick={() => handleReject(s.id)}>
                        <XCircle className="h-4 w-4 mr-1" /> Reject
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Battery Inventory */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Battery Inventory</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Battery</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Swaps</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stationBatteries.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm">{b.id}</TableCell>
                  <TableCell><BatteryGauge charge={b.charge} health={b.health} size="sm" /></TableCell>
                  <TableCell className="text-sm">{b.health}%</TableCell>
                  <TableCell className="text-sm">{Math.round(b.charge)}%</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                  <TableCell className="text-sm">{b.totalSwaps}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Swap History */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Swap Logs</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Old Battery</TableHead>
                <TableHead>New Battery</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stationSwaps.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="text-sm">{s.userName}</TableCell>
                  <TableCell className="text-sm">{s.oldBatteryId}</TableCell>
                  <TableCell className="text-sm">{s.newBatteryId}</TableCell>
                  <TableCell className="text-sm">{new Date(s.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell><StatusBadge status={s.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default StationDashboard;
