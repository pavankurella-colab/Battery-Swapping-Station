import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import {
  BatteryData, SwapRecord, BillingRecord, Notification, Station,
  mockSwaps, mockBilling, mockNotifications, mockStations, mockUsers, AppUser
} from "@/lib/mockData";

/* ✅ IMPORT LIVE API */
import { fetchLiveBatteryData } from "@/lib/api";

interface DataContextType {
  batteries: BatteryData[];
  swaps: SwapRecord[];
  billing: BillingRecord[];
  notifications: Notification[];
  stations: Station[];
  users: AppUser[];
  requestSwap: (userId: string, stationId: string, newBatteryId: string) => boolean;
  approveSwap: (swapId: string) => void;
  rejectSwap: (swapId: string) => void;
  markNotificationRead: (notifId: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};

export const DataProvider = ({ children }: { children: ReactNode }) => {

  const [batteries, setBatteries] = useState<BatteryData[]>([]);

  const [swaps, setSwaps] = useState<SwapRecord[]>([...mockSwaps]);
  const [billing, setBilling] = useState<BillingRecord[]>([...mockBilling]);
  const [notifications, setNotifications] = useState<Notification[]>([...mockNotifications]);
  const [stations] = useState<Station[]>([...mockStations]);
  const [users] = useState<AppUser[]>([...mockUsers]);

  /* 🔥 NEW: STORE LAST VALID LOCATION */
  const [lastValidLocation, setLastValidLocation] = useState({
    lat: 0,
    lng: 0,
  });

  /* 🔥 LIVE DATA */
  useEffect(() => {

    const fetchData = async () => {
      const data = await fetchLiveBatteryData();

      if (data) {

        console.log("API DATA:", data);

        /* 🔥 GPS FIX LOGIC */
        const lat = Number(data.latitude);
        const lng = Number(data.longitude);

        let finalLat = lat;
        let finalLng = lng;

        if (lat === 0 && lng === 0) {
          // ❌ Invalid GPS → use last known location
          finalLat = lastValidLocation.lat;
          finalLng = lastValidLocation.lng;
        } else {
          // ✅ Valid GPS → update memory
          setLastValidLocation({ lat, lng });
        }

        setBatteries([{
          id: String(data.device_id || "UNKNOWN_BATTERY"),
          assignedUserId: "demo-user",

          charge: Number(data.soc) || 0,
          voltage: Number(data.voltage) || 0,
          current: Number(data.current) || 0,
          temperature: Number(data.temperature) || 0,

          /* ✅ FIXED GPS */
          latitude: finalLat,
          longitude: finalLng,

          cycles: Number(data.cycles) || 0,

          health: 95,
          status: "Active",
          installTime: new Date().toISOString()
        }]);

      } else {
        console.warn("API failed — keeping previous battery data");
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 1000);

    return () => clearInterval(interval);

  }, [lastValidLocation]); // ✅ important

  /* 🔥 EXISTING LOGIC (UNCHANGED) */

  const requestSwap = useCallback((userId: string, stationId: string, newBatteryId: string) => {
    const user = users.find((u) => u.id === userId);
    const newBattery = batteries.find((b) => b.id === newBatteryId);
    if (!user || !newBattery || newBattery.status !== "Available") return false;

    const oldBattery = batteries.find((b) => b.id === user.currentBatteryId);
    const swap: SwapRecord = {
      id: `sw${Date.now()}`,
      userId,
      userName: user.name,
      oldBatteryId: oldBattery?.id || "None",
      oldHealth: oldBattery?.health || 0,
      oldCharge: oldBattery?.charge || 0,
      newBatteryId,
      newHealth: newBattery.health,
      newCharge: newBattery.charge,
      timestamp: new Date().toISOString(),
      stationId,
      status: "Pending",
    };
    setSwaps((prev) => [swap, ...prev]);
    return true;
  }, [batteries, users]);

  const approveSwap = useCallback((swapId: string) => {
    setSwaps((prev) =>
      prev.map((s) => {
        if (s.id === swapId && s.status === "Pending") {

          setBatteries((bats) =>
            bats.map((b) => {
              if (b.id === s.oldBatteryId)
                return { ...b, status: "Available" as const, assignedUserId: undefined };

              if (b.id === s.newBatteryId)
                return {
                  ...b,
                  status: "Active" as const,
                  assignedUserId: s.userId,
                  installTime: new Date().toISOString(),
                  cycles: b.cycles
                };

              return b;
            })
          );

          const bill: BillingRecord = {
            id: `bl${Date.now()}`,
            userId: s.userId,
            swapId: s.id,
            amount: 4.99,
            status: "Unpaid",
            timestamp: new Date().toISOString(),
            invoiceId: `INV-${String(Date.now()).slice(-4)}`,
          };
          setBilling((prev) => [bill, ...prev]);

          const notif: Notification = {
            id: `n${Date.now()}`,
            userId: s.userId,
            message: `Swap approved! New battery ${s.newBatteryId} installed.`,
            readStatus: false,
            timestamp: new Date().toISOString(),
            type: "success",
          };
          setNotifications((prev) => [notif, ...prev]);

          return { ...s, status: "Completed" as const };
        }
        return s;
      })
    );
  }, []);

  const rejectSwap = useCallback((swapId: string) => {
    setSwaps((prev) =>
      prev.map((s) => (s.id === swapId ? { ...s, status: "Rejected" as const } : s))
    );
  }, []);

  const markNotificationRead = useCallback((notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, readStatus: true } : n))
    );
  }, []);

  return (
    <DataContext.Provider
      value={{
        batteries,
        swaps,
        billing,
        notifications,
        stations,
        users,
        requestSwap,
        approveSwap,
        rejectSwap,
        markNotificationRead
      }}
    >
      {children}
    </DataContext.Provider>
  );
};