import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase";

/* 🔥 LIVE DATA */
import { useData } from "@/contexts/DataContext";

/* ✅ SAME RANGE LOGIC */
import { calculateDynamicRange } from "@/lib/rangeCalculator";

const CustomerDashboard = () => {

  const { batteries } = useData();

  const [data, setData] = useState<any>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [userName, setUserName] = useState("User");

  /* ---------- FETCH USER NAME ---------- */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const uid = localStorage.getItem("uid");
        if (!uid) return;

        const ref = doc(db, "users", uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setUserName(snap.data().name || "User");
        }
      } catch (err) {
        console.error("User fetch error:", err);
      }
    };

    fetchUser();
  }, []);

  /* 🔥 LIVE DATA */
  useEffect(() => {

    if (batteries.length > 0) {

      const live = batteries[0];

      setData({
        battery_id: live.id,
        soc: live.charge ?? 0,
        soh: live.health ?? 100,
        temperature: live.temperature ?? 0,
        voltage: live.voltage ?? 0,
        current: live.current ?? 0,
        speed: live.speed ?? 0,
        cycles: live.cycles ?? 0   // ✅ FIXED
      });

      setLastUpdated(new Date().toLocaleTimeString());
    }

  }, [batteries]);

  if (!data) {
    return (
      <div className="p-6 text-gray-500">
        Waiting for live battery data...
      </div>
    );
  }

  /* 🔥 SAME RANGE CALCULATION AS MYBATTERY */
  const rangeData = calculateDynamicRange({
    soc: data.soc,
    voltage: data.voltage,
    current: data.current,
    temperature: data.temperature,
  });

  const range = parseFloat(rangeData.range);

  /* ---------- HEALTH ---------- */
  let healthStatus = "Good";
  let healthColor = "text-green-500";

  if (data.soh < 80) {
    healthStatus = "Moderate";
    healthColor = "text-yellow-500";
  }

  if (data.soh < 60 || data.temperature > 45) {
    healthStatus = "Critical";
    healthColor = "text-red-500";
  }

  /* ---------- ALERTS ---------- */
  let alertMessage = "";

  if (data.soc < 20) {
    alertMessage = "🔴 Low Battery - Please recharge soon";
  } else if (data.temperature > 45) {
    alertMessage = "🔥 High Temperature - Battery overheating";
  }

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">
            Welcome, {userName} 👋
          </h2>
          <p className="text-sm text-gray-500">
            Here is your battery status overview
          </p>
        </div>

        <div className="text-sm text-green-500 flex items-center gap-2">
          <span className="animate-pulse h-2 w-2 bg-green-500 rounded-full"></span>
          Live • Updated at {lastUpdated}
        </div>
      </div>

      {/* 🔋 BATTERY STATUS */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`text-3xl font-bold mb-2 ${
              data.soc > 60
                ? "text-green-500"
                : data.soc > 30
                ? "text-yellow-500"
                : "text-red-500"
            }`}
          >
            {data.soc}%
          </div>
          <Progress value={data.soc} className="h-3" />
        </CardContent>
      </Card>

      {/* ⚠️ ALERTS */}
      {alertMessage && (
        <Card className="border-red-400 bg-red-50">
          <CardContent className="text-red-600 font-semibold">
            {alertMessage}
          </CardContent>
        </Card>
      )}

      {/* 🔥 BATTERY INTELLIGENCE */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Intelligence</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <p className="text-sm text-muted-foreground">Remaining Range</p>
            <p className="text-2xl font-bold text-green-500">
              {range} km
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Health Status</p>
            <p className={`text-2xl font-bold ${healthColor}`}>
              {healthStatus}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Battery Cycles</p>
            <p className="text-2xl font-bold">
              {data.cycles}   {/* ✅ FIXED */}
            </p>
          </div>

        </CardContent>
      </Card>

      {/* 📍 BASIC INFO */}
      <Card>
        <CardHeader>
          <CardTitle>Battery Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">

          <div className="flex justify-between">
            <span>Battery ID</span>
            <span className="font-semibold">{data.battery_id}</span>
          </div>

          <div className="flex justify-between">
            <span>Status</span>
            <Badge
              className={
                data.soc > 30
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }
            >
              {data.soc > 30 ? "ACTIVE" : "LOW BATTERY"}
            </Badge>
          </div>

          <div className="flex justify-between">
            <span>Speed</span>
            <span>{data.speed} km/h</span>
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default CustomerDashboard;