import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { useNavigate } from "react-router-dom";
import LiveMap from "@/components/LiveMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stations } from "@/data/stations";

import GaugeChart from "react-gauge-chart";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ✅ IMPORT RANGE CALCULATOR */
import { calculateDynamicRange } from "@/lib/rangeCalculator";

/* 🔥 DISTANCE */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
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

const MyBattery = () => {
  const { user } = useAuth();
  const { batteries } = useData();
  const navigate = useNavigate();

  if (!user) return null;

  /* 🔥 FIX: USE LIVE BATTERY DIRECTLY */
  const myBattery = batteries.length > 0 ? batteries[0] : null;

  /* 🔥 SAFE FALLBACK */
  if (!myBattery) {
    return (
      <div className="p-6 text-gray-500">
        Waiting for live battery data...
      </div>
    );
  }

  /* 🔥 CLEAN VALUES */
  const charge = Number(myBattery.charge) || 0;
  const voltage = Number(myBattery.voltage) || 51.8;
  const current = Number(myBattery.current) || 0;
  const temp = Number(myBattery.temperature) || 0;

  const tempPercent = Math.min(temp / 60, 1);

  /* ✅ RANGE CALCULATION */
  const rangeData = calculateDynamicRange({
    soc: charge,
    voltage,
    current,
    temperature: temp,
  });

  const range = parseFloat(rangeData.range);

  /* 📍 LOCATION */
  const lat = parseFloat(myBattery.latitude) || 16.54;
  const lng = parseFloat(myBattery.longitude) || 81.52;

  const nearestStations =
    lat && lng
      ? stations
          .map((s) => ({
            ...s,
            distance: calculateDistance(lat, lng, s.lat, s.lng),
          }))
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 4)
      : [];

  const sohData = [
    { time: "D1", soh: 98 },
    { time: "D2", soh: 97 },
    { time: "D3", soh: 96 },
    { time: "D4", soh: 95 },
    { time: "D5", soh: 95 },
  ];

  const gaugeStyle = { width: 180 };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">

      <h1 className="text-2xl font-bold">My Battery 🔋</h1>

      {/* 🔋 CHARGE */}
      <Card>
        <CardHeader>
          <CardTitle>Charge & Range</CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-6 items-center">

          <div className="flex flex-col items-center">
            <div style={gaugeStyle}>
              <GaugeChart
                id="charge"
                percent={charge / 100}
                colors={["#ef4444", "#f59e0b", "#22c55e"]}
                arcWidth={0.3}
                needleColor="#000"
              />
            </div>
            <p className="mt-2 font-bold text-lg">
              {charge}%
            </p>
          </div>

          <div>
            <p className="text-muted-foreground">Estimated Range</p>
            <p className="text-3xl font-bold text-green-500">
              {range} km
            </p>
            <p className="text-sm text-gray-400">
              {rangeData.consumption} Wh/km
            </p>
          </div>

        </CardContent>
      </Card>

      {/* 🗺️ MAP + STATIONS */}
      <Card>
        <CardHeader>
          <CardTitle>Map & Nearest Stations</CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-4">

          <div className="h-[300px]">
            <LiveMap lat={lat} lng={lng} />
          </div>

          <div className="space-y-3">
            {nearestStations.map((station) => (
              <div
                key={station.id}
                className="p-3 border rounded-lg cursor-pointer hover:bg-gray-100"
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
                <p className="font-semibold">{station.name}</p>
                <p className="text-xs">{station.location}</p>
                <p className="text-xs text-blue-600">
                  {station.distance.toFixed(1)} km away
                </p>
              </div>
            ))}
          </div>

        </CardContent>
      </Card>

      {/* 🌡️ TEMPERATURE */}
      <Card>
        <CardHeader>
          <CardTitle>Temperature</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center">

          <div style={gaugeStyle}>
            <GaugeChart
              id="temp"
              percent={tempPercent}
              colors={["#22c55e", "#f59e0b", "#ef4444"]}
              arcWidth={0.3}
              needleColor="#000"
            />
          </div>

          <p className="mt-2 font-bold text-lg">
            {temp} °C
          </p>

        </CardContent>
      </Card>

      {/* 🔋 SOH */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Health</CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-6">

          <div className="flex flex-col items-center">
            <div style={gaugeStyle}>
              <GaugeChart
                id="soh"
                percent={(myBattery.health || 100) / 100}
                colors={["#ef4444", "#f59e0b", "#22c55e"]}
                arcWidth={0.3}
                needleColor="#000"
              />
            </div>

            <p className="mt-2 font-bold text-lg">
              {myBattery.health || 100}%
            </p>

            <p className="text-sm text-muted-foreground">
              Cycles: {myBattery.cycles ?? 0}
            </p>
          </div>

          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer>
              <LineChart data={sohData}>
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="soh" stroke="#22c55e" />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default MyBattery;