import React from "react";
import { useData } from "@/contexts/DataContext";
import MetricCard from "@/components/MetricCard";
import StatusBadge from "@/components/StatusBadge";
import { Users, MapPin, Battery, ArrowLeftRight, DollarSign, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { dailySwapData, batteryHealthDistribution } from "@/lib/mockData";

const PIE_COLORS = ["hsl(152,70%,45%)", "hsl(210,80%,55%)", "hsl(38,92%,55%)", "hsl(0,80%,60%)", "hsl(252,85%,60%)"];

const AdminDashboard = () => {
  const { batteries, swaps, billing, stations, users } = useData();

  const totalRevenue = billing.reduce((a, b) => a + b.amount, 0);
  const totalCustomers = users.filter((u) => u.role === "customer").length;
  const suspiciousSwaps = swaps.filter((s) => {
    const userSwaps = swaps.filter((sw) => sw.userId === s.userId);
    return userSwaps.length > 3;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm">Central Management System</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard title="Total Users" value={totalCustomers} icon={Users} variant="primary" />
        <MetricCard title="Stations" value={stations.length} icon={MapPin} />
        <MetricCard title="Batteries" value={batteries.length} icon={Battery} />
        <MetricCard title="Total Swaps" value={swaps.length} icon={ArrowLeftRight} />
        <MetricCard title="Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={DollarSign} trend={{ value: 18.3, positive: true }} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Daily Swap Volume</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dailySwapData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230,20%,90%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(230,20%,90%)", fontSize: 12 }} />
                <Bar dataKey="swaps" fill="hsl(252,85%,60%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Battery Health Distribution</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={batteryHealthDistribution} dataKey="count" nameKey="range" cx="50%" cy="50%" outerRadius={100} label={({ range, count }) => `${range}: ${count}`} labelLine={false}>
                  {batteryHealthDistribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Station Overview */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Station Overview</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Station</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Total Batteries</TableHead>
                <TableHead>Available</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stations.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium text-sm">{s.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{s.location}</TableCell>
                  <TableCell className="text-sm">{s.totalBatteries}</TableCell>
                  <TableCell className="text-sm">{s.availableBatteries}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Suspicious Activity */}
      <Card className="shadow-card border-warning/30">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" /> Suspicious Activity Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Swap Count</TableHead>
                <TableHead>Flag</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...new Set(suspiciousSwaps.map((s) => s.userId))].map((uid) => {
                const u = users.find((u) => u.id === uid);
                const count = swaps.filter((s) => s.userId === uid).length;
                return (
                  <TableRow key={uid}>
                    <TableCell className="text-sm">{u?.name || uid}</TableCell>
                    <TableCell className="text-sm">{count}</TableCell>
                    <TableCell><StatusBadge status={count > 5 ? "Critical" : "Pending"} /></TableCell>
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

export default AdminDashboard;
