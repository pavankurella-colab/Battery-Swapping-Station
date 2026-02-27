import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, ArrowLeftRight } from "lucide-react";
import { toast } from "sonner";

const StationSwapRequests = () => {
  const { user } = useAuth();
  const { swaps, approveSwap, rejectSwap } = useData();
  if (!user) return null;

  const stationSwaps = swaps.filter((s) => s.stationId === user.stationId);
  const pending = stationSwaps.filter((s) => s.status === "Pending");
  const completed = stationSwaps.filter((s) => s.status !== "Pending");

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Swap Requests</h1>
        <p className="text-muted-foreground text-sm">{pending.length} pending · {completed.length} completed</p>
      </div>

      {pending.length > 0 && (
        <Card className="shadow-card border-warning/30">
          <CardHeader><CardTitle className="font-display text-lg text-warning">Pending Requests</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Old Battery</TableHead>
                  <TableHead>Requested Battery</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pending.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium text-sm">{s.userName}</TableCell>
                    <TableCell className="font-mono text-sm">{s.oldBatteryId}</TableCell>
                    <TableCell className="font-mono text-sm">{s.newBatteryId}</TableCell>
                    <TableCell className="text-sm">{new Date(s.timestamp).toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground" onClick={() => { approveSwap(s.id); toast.success("Approved!"); }}>
                          <CheckCircle className="h-4 w-4 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-critical border-critical/30 hover:bg-critical/10" onClick={() => { rejectSwap(s.id); toast.info("Rejected"); }}>
                          <XCircle className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">All Swap Logs</CardTitle></CardHeader>
        <CardContent>
          {stationSwaps.length === 0 ? (
            <div className="py-12 text-center">
              <ArrowLeftRight className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No swaps yet</p>
            </div>
          ) : (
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
                    <TableCell className="font-mono text-sm">{s.oldBatteryId}</TableCell>
                    <TableCell className="font-mono text-sm">{s.newBatteryId}</TableCell>
                    <TableCell className="text-sm">{new Date(s.timestamp).toLocaleString()}</TableCell>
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

export default StationSwapRequests;
