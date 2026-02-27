import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeftRight } from "lucide-react";

const SwapHistory = () => {
  const { user } = useAuth();
  const { swaps } = useData();
  if (!user) return null;

  const mySwaps = swaps.filter((s) => s.userId === user.id);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Swap History</h1>
        <p className="text-muted-foreground text-sm">{mySwaps.length} total swaps</p>
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-6">
          {mySwaps.length === 0 ? (
            <div className="py-12 text-center">
              <ArrowLeftRight className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No swap history yet</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Old Battery</TableHead>
                  <TableHead>Old Health</TableHead>
                  <TableHead>Old Charge</TableHead>
                  <TableHead>New Battery</TableHead>
                  <TableHead>New Health</TableHead>
                  <TableHead>New Charge</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mySwaps.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="text-sm">{new Date(s.timestamp).toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-sm">{s.oldBatteryId}</TableCell>
                    <TableCell className="text-sm">{s.oldHealth}%</TableCell>
                    <TableCell className="text-sm">{s.oldCharge}%</TableCell>
                    <TableCell className="font-mono text-sm">{s.newBatteryId}</TableCell>
                    <TableCell className="text-sm">{s.newHealth}%</TableCell>
                    <TableCell className="text-sm">{s.newCharge}%</TableCell>
                    <TableCell><StatusBadge status={s.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SwapHistory;
