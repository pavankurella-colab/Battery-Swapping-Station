import { Battery, User, MapPin, Zap, CreditCard, Bell } from "lucide-react";

export type UserRole = "customer" | "station_owner" | "admin";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  currentBatteryId: string | null;
  stationId: string | null;
}

/* ✅ UPDATED STATION TYPE */
export interface Station {
  id: string;
  name: string;
  location: string;
  ownerId: string;

  totalBatteries: number;
  availableBatteries: number;

  // ✅ NEW (for advanced UI)
  chargingBatteries?: number;
  inUseBatteries?: number;

  // Optional location (for maps if needed)
  lat?: number;
  lng?: number;
}

/* ✅ UPDATED BATTERY TYPE (CRITICAL FIX) */
export interface BatteryData {
  id: string;
  stationId?: string;

  charge: number;

  // 🔥 LIVE DATA FIELDS
  voltage?: number;
  current?: number;
  temperature?: number;

  latitude?: number;
  longitude?: number;

  speed?: number;

  health: number;
  status: "Available" | "Active" | "Locked" | "Damaged";
  totalSwaps: number;

  assignedUserId?: string;
  installTime?: string;
}

export interface SwapRecord {
  id: string;
  userId: string;
  userName: string;
  oldBatteryId: string;
  oldHealth: number;
  oldCharge: number;
  newBatteryId: string;
  newHealth: number;
  newCharge: number;
  timestamp: string;
  stationId: string;
  status: "Completed" | "Pending" | "Rejected";
}

export interface BillingRecord {
  id: string;
  userId: string;
  swapId: string;
  amount: number;
  status: "Paid" | "Unpaid";
  timestamp: string;
  invoiceId: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  readStatus: boolean;
  timestamp: string;
  type: "info" | "warning" | "success";
}

/* ================= MOCK DATA (UNCHANGED LOGIC) ================= */

export const mockUsers: AppUser[] = [
  { id: "u1", name: "Alex Chen", email: "alex@ev.com", phone: "+1-555-0101", role: "customer", currentBatteryId: "b3", stationId: "s1" },
  { id: "u2", name: "Sarah Kim", email: "sarah@ev.com", phone: "+1-555-0102", role: "customer", currentBatteryId: "b7", stationId: "s2" },
  { id: "u3", name: "Mike Johnson", email: "mike@ev.com", phone: "+1-555-0103", role: "customer", currentBatteryId: null, stationId: "s1" },
  { id: "so1", name: "James Park", email: "james@station.com", phone: "+1-555-0201", role: "station_owner", currentBatteryId: null, stationId: "s1" },
  { id: "so2", name: "Lisa Wang", email: "lisa@station.com", phone: "+1-555-0202", role: "station_owner", currentBatteryId: null, stationId: "s2" },
  { id: "a1", name: "Admin User", email: "admin@bss.com", phone: "+1-555-0301", role: "admin", currentBatteryId: null, stationId: null },
];

export const mockStations: Station[] = [
  { id: "s1", name: "Downtown Hub", location: "123 Main St", ownerId: "so1", totalBatteries: 12, availableBatteries: 5, chargingBatteries: 4, inUseBatteries: 3 },
  { id: "s2", name: "Uptown Center", location: "456 Park Ave", ownerId: "so2", totalBatteries: 8, availableBatteries: 3, chargingBatteries: 2, inUseBatteries: 3 },
  { id: "s3", name: "East Side Depot", location: "789 East Blvd", ownerId: "so1", totalBatteries: 15, availableBatteries: 7, chargingBatteries: 4, inUseBatteries: 4 },
];

export const mockBatteries: BatteryData[] = [
  { id: "b1", stationId: "s1", health: 95, charge: 100, status: "Available", totalSwaps: 5 },
  { id: "b2", stationId: "s1", health: 88, charge: 92, status: "Available", totalSwaps: 12 },
  { id: "b3", stationId: "s1", health: 76, charge: 45, status: "Active", totalSwaps: 28, assignedUserId: "u1" },
];

export const mockSwaps: SwapRecord[] = [
  { id: "sw1", userId: "u1", userName: "Alex Chen", oldBatteryId: "b5", oldHealth: 35, oldCharge: 8, newBatteryId: "b3", newHealth: 78, newCharge: 100, timestamp: "2025-02-25T10:30:00Z", stationId: "s1", status: "Completed" },
];

export const mockBilling: BillingRecord[] = [
  { id: "bl1", userId: "u1", swapId: "sw1", amount: 4.99, status: "Paid", timestamp: "2025-02-25T10:30:00Z", invoiceId: "INV-001" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", message: "Battery low", readStatus: false, timestamp: "2025-02-27T08:00:00Z", type: "warning" },
];