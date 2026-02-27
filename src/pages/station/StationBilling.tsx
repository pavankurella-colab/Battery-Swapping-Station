import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import MetricCard from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, CreditCard, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const StationBilling = () => {
  const { user } = useAuth();
  const { billing, swaps } = useData();
  if (!user) return null;

  const stationSwapIds = swaps.filter((s) => s.stationId === user.stationId).map((s) => s.id);
  const stationBilling = billing.filter((b) => stationSwapIds.includes(b.swapId));
  const totalRevenue = stationBilling.reduce((a, b) => a + b.amount, 0);
  const paid = stationBilling.filter((b) => b.status === "Paid").reduce((a, b) => a + b.amount, 0);
  const unpaid = stationBilling.filter((b) => b.status === "Unpaid").reduce((a, b) => a + b.amount, 0);

  const chartData = [
    { name: "Paid", value: paid },
    { name: "Unpaid", value: unpaid },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Billing & Revenue</h1>
        <p className="text-muted-foreground text-sm">Track your station's financial performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={DollarSign} variant="primary" />
        <MetricCard title="Paid" value={`$${paid.toFixed(2)}`} icon={TrendingUp} variant="success" />
        <MetricCard title="Unpaid" value={`$${unpaid.toFixed(2)}`} icon={CreditCard} variant={unpaid > 0 ? "warning" : "default"} />
      </div>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Revenue Breakdown</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230,20%,90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(230,20%,90%)", fontSize: 12 }} />
              <Bar dataKey="value" fill="hsl(252,85%,60%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">All Invoices</CardTitle></CardHeader>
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
              {stationBilling.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm">{b.invoiceId}</TableCell>
                  <TableCell className="text-sm">{new Date(b.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell className="text-sm font-medium">${b.amount.toFixed(2)}</TableCell>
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

export default StationBilling;
