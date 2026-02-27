import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users } from "lucide-react";

const StationCustomers = () => {
  const { user } = useAuth();
  const { users, batteries, swaps } = useData();
  if (!user) return null;

  const stationCustomers = users.filter((u) => u.role === "customer" && u.stationId === user.stationId);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Customers</h1>
        <p className="text-muted-foreground text-sm">{stationCustomers.length} registered customers</p>
      </div>

      <Card className="shadow-card">
        <CardContent className="pt-6">
          {stationCustomers.length === 0 ? (
            <div className="py-12 text-center">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No customers at this station</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Battery</TableHead>
                  <TableHead>Battery Status</TableHead>
                  <TableHead>Swaps</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stationCustomers.map((c) => {
                  const bat = batteries.find((b) => b.assignedUserId === c.id);
                  const swapCount = swaps.filter((s) => s.userId === c.id).length;
                  return (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium text-sm">{c.name}</TableCell>
                      <TableCell className="text-sm">{c.email}</TableCell>
                      <TableCell className="text-sm">{c.phone}</TableCell>
                      <TableCell className="font-mono text-sm">{bat?.id || "None"}</TableCell>
                      <TableCell>{bat ? <StatusBadge status={bat.status} /> : <span className="text-muted-foreground text-sm">—</span>}</TableCell>
                      <TableCell className="text-sm">{swapCount}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StationCustomers;
