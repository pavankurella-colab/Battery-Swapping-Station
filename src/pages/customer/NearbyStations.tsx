import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { useNavigate } from "react-router-dom";
import { stations } from "@/data/stations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* ✅ RANGE CALCULATOR */
import { calculateDynamicRange } from "@/lib/rangeCalculator";

/* 🔥 DISTANCE FUNCTION */
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const NearByStation = () => {
  const { user } = useAuth();
  const { batteries } = useData();
  const navigate = useNavigate();

  if (!user) return null;

  /* 🔥 FIX: USE LIVE BATTERY */
  const myBattery = batteries.length > 0 ? batteries[0] : null;

  /* 🔥 SAFE FALLBACK */
  if (!myBattery) {
    return (
      <div className="p-6 text-gray-500">
        Waiting for live battery data...
      </div>
    );
  }

  /* 🔋 CLEAN VALUES */
  const charge = Number(myBattery.charge) || 0;
  const voltage = Number(myBattery.voltage) || 51.8;
  const current = Number(myBattery.current) || 0;
  const temp = Number(myBattery.temperature) || 0;

  /* 📍 LOCATION */
  const lat = Number(myBattery.latitude) || 16.54;
  const lng = Number(myBattery.longitude) || 81.52;

  /* 🔥 RANGE CALCULATION */
  const rangeData = calculateDynamicRange({
    soc: charge,
    voltage,
    current,
    temperature: temp,
  });

  const availableRange = parseFloat(rangeData.range) || 0;
  const SAFE_RANGE = availableRange * 0.8;

  /* 🔥 PROCESS STATIONS (SAFE) */
  const processedStations = stations
    .map((s) => {
      const distance = getDistance(lat, lng, s.lat, s.lng);

      const reachable = availableRange > 0 ? distance <= SAFE_RANGE : false;

      const remainingSOC =
        availableRange > 0
          ? charge - (distance / availableRange) * charge
          : 0;

      const total = s.totalBatteries ?? 20;
      const available = s.availableBatteries ?? 5;
      const charging = s.chargingBatteries ?? 7;
      const inUse = s.inUseBatteries ?? 8;

      let status = "Good";
      if (available < 3) status = "Low";
      if (available === 0) status = "Busy";

      return {
        ...s,
        distance,
        reachable,
        remainingSOC: remainingSOC.toFixed(1),
        total,
        available,
        charging,
        inUse,
        status,
      };
    })
    .sort((a, b) => a.distance - b.distance);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">

      <h1 className="text-2xl font-bold">
        Nearby Charging Stations ⚡
      </h1>

      {/* 🔋 RANGE INFO */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Range Analysis</CardTitle>
        </CardHeader>

        <CardContent>
          <p><b>SOC:</b> {charge}%</p>
          <p><b>Estimated Range:</b> {availableRange.toFixed(1)} km</p>
          <p><b>Safe Range:</b> {SAFE_RANGE.toFixed(1)} km</p>
          <p className="text-sm text-gray-400">
            Consumption: {rangeData.consumption} Wh/km
          </p>
        </CardContent>
      </Card>

      {/* ⚡ STATIONS LIST */}
      <Card>
        <CardHeader>
          <CardTitle>Stations with Availability</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          {processedStations.map((station) => (
            <div
              key={station.id}
              className="p-4 border rounded-xl hover:bg-gray-100 cursor-pointer"
              onClick={() =>
                navigate("/customer/route", {
                  state: {
                    station,
                    userLat: lat,
                    userLng: lng,
                  },
                })
              }
            >
              <h3 className="font-semibold text-lg">
                {station.name}
              </h3>

              <p className="text-sm text-gray-500">
                {station.location}
              </p>

              <p className="text-sm">
                Distance: {station.distance.toFixed(2)} km
              </p>

              {station.reachable ? (
                <p className="text-green-600 font-semibold">
                  ✅ Reachable
                </p>
              ) : (
                <p className="text-red-600 font-semibold">
                  ❌ Not Reachable
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <p>🔋 Total: {station.total}</p>
                <p className="text-green-600">🟢 Available: {station.available}</p>
                <p className="text-yellow-600">⚡ Charging: {station.charging}</p>
                <p className="text-red-600">🔴 In Use: {station.inUse}</p>
              </div>

              <p className="mt-2 text-sm font-medium">
                {station.available > 5
                  ? "🟢 No waiting - Batteries available"
                  : station.available > 0
                  ? "🟡 Limited batteries - Possible wait"
                  : "🔴 Station busy - No batteries available"}
              </p>

              <p className="text-xs text-gray-500">
                Remaining SOC after reach: {station.remainingSOC}%
              </p>

            </div>
          ))}

        </CardContent>
      </Card>

    </div>
  );
};

export default NearByStation;