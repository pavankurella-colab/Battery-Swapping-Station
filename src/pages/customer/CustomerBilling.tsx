import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import MetricCard from "@/components/MetricCard";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CreditCard, DollarSign } from "lucide-react";

const CustomerBilling = () => {
  const { user } = useAuth();
  const { billing } = useData();
  if (!user) return null;

  const myBilling = billing.filter((b) => b.userId === user.id);
  const totalPaid = myBilling.filter((b) => b.status === "Paid").reduce((a, b) => a + b.amount, 0);
  const totalUnpaid = myBilling.filter((b) => b.status === "Unpaid").reduce((a, b) => a + b.amount, 0);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Billing</h1>
        <p className="text-muted-foreground text-sm">Your payment history</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Total Paid" value={`$${totalPaid.toFixed(2)}`} icon={DollarSign} variant="success" />
        <MetricCard title="Unpaid" value={`$${totalUnpaid.toFixed(2)}`} icon={CreditCard} variant={totalUnpaid > 0 ? "warning" : "default"} />
        <MetricCard title="Total Invoices" value={myBilling.length} icon={CreditCard} />
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Swap ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myBilling.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-sm">{b.invoiceId}</TableCell>
                  <TableCell className="text-sm">{new Date(b.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell className="font-mono text-sm">{b.swapId}</TableCell>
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

export default CustomerBilling;
