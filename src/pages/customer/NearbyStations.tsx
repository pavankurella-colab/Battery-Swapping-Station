import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import BatteryGauge from "@/components/BatteryGauge";
import StatusBadge from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, Battery, Zap } from "lucide-react";
import { toast } from "sonner";

const NearbyStations = () => {
  const { user } = useAuth();
  const { batteries, stations, requestSwap } = useData();
  const [selectedStation, setSelectedStation] = useState<string | null>(null);

  if (!user) return null;

  const handleSwap = (batteryId: string, stationId: string) => {
    const success = requestSwap(user.id, stationId, batteryId);
    if (success) {
      toast.success("Swap request submitted!");
      setSelectedStation(null);
    } else {
      toast.error("Swap request failed.");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Nearby Stations</h1>
        <p className="text-muted-foreground text-sm">Find available batteries at stations near you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stations.map((station) => {
          const stationBatteries = batteries.filter((b) => b.stationId === station.id);
          const available = stationBatteries.filter((b) => b.status === "Available");

          return (
            <Card key={station.id} className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="font-display text-base">{station.name}</CardTitle>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" /> {station.location}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Zap className="h-4 w-4 text-primary" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <p className="text-xl font-display font-bold">{stationBatteries.length}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Total</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-display font-bold text-success">{available.length}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Available</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-display font-bold">{stationBatteries.filter((b) => b.status === "Active").length}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Active</p>
                  </div>
                </div>

                <Dialog open={selectedStation === station.id} onOpenChange={(open) => setSelectedStation(open ? station.id : null)}>
                  <DialogTrigger asChild>
                    <Button className="w-full gradient-primary text-primary-foreground hover:opacity-90" size="sm" disabled={available.length === 0}>
                      <Battery className="mr-2 h-4 w-4" />
                      {available.length > 0 ? "View Available Batteries" : "No Batteries Available"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-display">Batteries at {station.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-3 max-h-96 overflow-auto">
                      {available.map((b) => (
                        <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <BatteryGauge charge={b.charge} health={b.health} size="sm" />
                            <div>
                              <p className="font-medium text-sm">{b.id}</p>
                              <p className="text-xs text-muted-foreground">Health: {b.health}% · Charge: {b.charge}% · Swaps: {b.totalSwaps}</p>
                            </div>
                          </div>
                          <Button size="sm" onClick={() => handleSwap(b.id, station.id)}>Request</Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default NearbyStations;
