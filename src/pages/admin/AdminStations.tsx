import React from "react";
import { useData } from "@/contexts/DataContext";
import StatusBadge from "@/components/StatusBadge";
import MetricCard from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MapPin, Battery, Users } from "lucide-react";

const AdminStations = () => {
  const { stations, batteries, users, swaps } = useData();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Station Management</h1>
        <p className="text-muted-foreground text-sm">{stations.length} registered stations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stations.map((station) => {
          const stBatteries = batteries.filter((b) => b.stationId === station.id);
          const owner = users.find((u) => u.id === station.ownerId);
          const stSwaps = swaps.filter((s) => s.stationId === station.id);

          return (
            <Card key={station.id} className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> {station.name}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{station.location}</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-display font-bold">{stBatteries.length}</p>
                    <p className="text-[10px] text-muted-foreground">Batteries</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-success/10">
                    <p className="text-lg font-display font-bold text-success">{stBatteries.filter((b) => b.status === "Available").length}</p>
                    <p className="text-[10px] text-muted-foreground">Available</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-display font-bold">{stSwaps.length}</p>
                    <p className="text-[10px] text-muted-foreground">Swaps</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Owner: <span className="font-medium text-foreground">{owner?.name || "Unknown"}</span></p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminStations;
