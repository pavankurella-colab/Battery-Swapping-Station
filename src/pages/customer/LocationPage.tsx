import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import LiveMap from "@/components/LiveMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LocationPage = () => {

  const { user } = useAuth();
  const { batteries } = useData();

  if (!user) return null;

  const myBattery = batteries.find(
    (b) => b.assignedUserId === user.id
  );

  // ✅ fallback if no real GPS yet
  const lat = myBattery?.lat || 16.54;
  const lng = myBattery?.lng || 81.52;

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold">
        📍 Live Battery Location
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>Tracker</CardTitle>
        </CardHeader>

        <CardContent>
          <LiveMap lat={lat} lng={lng} />
        </CardContent>
      </Card>

    </div>
  );
};

export default LocationPage;