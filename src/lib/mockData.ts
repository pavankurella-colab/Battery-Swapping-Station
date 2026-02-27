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

export interface Station {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  totalBatteries: number;
  availableBatteries: number;
}

export interface BatteryData {
  id: string;
  stationId: string;
  health: number;
  charge: number;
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

// Mock users
export const mockUsers: AppUser[] = [
  { id: "u1", name: "Alex Chen", email: "alex@ev.com", phone: "+1-555-0101", role: "customer", currentBatteryId: "b3", stationId: "s1" },
  { id: "u2", name: "Sarah Kim", email: "sarah@ev.com", phone: "+1-555-0102", role: "customer", currentBatteryId: "b7", stationId: "s2" },
  { id: "u3", name: "Mike Johnson", email: "mike@ev.com", phone: "+1-555-0103", role: "customer", currentBatteryId: null, stationId: "s1" },
  { id: "so1", name: "James Park", email: "james@station.com", phone: "+1-555-0201", role: "station_owner", currentBatteryId: null, stationId: "s1" },
  { id: "so2", name: "Lisa Wang", email: "lisa@station.com", phone: "+1-555-0202", role: "station_owner", currentBatteryId: null, stationId: "s2" },
  { id: "a1", name: "Admin User", email: "admin@bss.com", phone: "+1-555-0301", role: "admin", currentBatteryId: null, stationId: null },
];

export const mockStations: Station[] = [
  { id: "s1", name: "Downtown Hub", location: "123 Main St, Downtown", ownerId: "so1", totalBatteries: 12, availableBatteries: 5 },
  { id: "s2", name: "Uptown Center", location: "456 Park Ave, Uptown", ownerId: "so2", totalBatteries: 8, availableBatteries: 3 },
  { id: "s3", name: "East Side Depot", location: "789 East Blvd", ownerId: "so1", totalBatteries: 15, availableBatteries: 7 },
];

export const mockBatteries: BatteryData[] = [
  { id: "b1", stationId: "s1", health: 95, charge: 100, status: "Available", totalSwaps: 5 },
  { id: "b2", stationId: "s1", health: 88, charge: 92, status: "Available", totalSwaps: 12 },
  { id: "b3", stationId: "s1", health: 76, charge: 45, status: "Active", totalSwaps: 28, assignedUserId: "u1", installTime: "2025-02-25T10:30:00Z" },
  { id: "b4", stationId: "s1", health: 92, charge: 100, status: "Available", totalSwaps: 8 },
  { id: "b5", stationId: "s1", health: 30, charge: 0, status: "Damaged", totalSwaps: 45 },
  { id: "b6", stationId: "s2", health: 97, charge: 100, status: "Available", totalSwaps: 2 },
  { id: "b7", stationId: "s2", health: 82, charge: 67, status: "Active", totalSwaps: 18, assignedUserId: "u2", installTime: "2025-02-26T14:00:00Z" },
  { id: "b8", stationId: "s2", health: 90, charge: 85, status: "Available", totalSwaps: 10 },
  { id: "b9", stationId: "s2", health: 45, charge: 20, status: "Locked", totalSwaps: 38 },
  { id: "b10", stationId: "s3", health: 99, charge: 100, status: "Available", totalSwaps: 1 },
  { id: "b11", stationId: "s3", health: 85, charge: 78, status: "Available", totalSwaps: 15 },
  { id: "b12", stationId: "s3", health: 70, charge: 55, status: "Available", totalSwaps: 30 },
];

export const mockSwaps: SwapRecord[] = [
  { id: "sw1", userId: "u1", userName: "Alex Chen", oldBatteryId: "b5", oldHealth: 35, oldCharge: 8, newBatteryId: "b3", newHealth: 78, newCharge: 100, timestamp: "2025-02-25T10:30:00Z", stationId: "s1", status: "Completed" },
  { id: "sw2", userId: "u2", userName: "Sarah Kim", oldBatteryId: "b9", oldHealth: 50, oldCharge: 12, newBatteryId: "b7", newHealth: 85, newCharge: 100, timestamp: "2025-02-26T14:00:00Z", stationId: "s2", status: "Completed" },
  { id: "sw3", userId: "u1", userName: "Alex Chen", oldBatteryId: "b2", oldHealth: 90, oldCharge: 5, newBatteryId: "b5", newHealth: 40, newCharge: 95, timestamp: "2025-02-20T09:15:00Z", stationId: "s1", status: "Completed" },
  { id: "sw4", userId: "u3", userName: "Mike Johnson", oldBatteryId: "b4", oldHealth: 93, oldCharge: 3, newBatteryId: "b1", newHealth: 96, newCharge: 100, timestamp: "2025-02-24T16:45:00Z", stationId: "s1", status: "Pending" },
];

export const mockBilling: BillingRecord[] = [
  { id: "bl1", userId: "u1", swapId: "sw1", amount: 4.99, status: "Paid", timestamp: "2025-02-25T10:30:00Z", invoiceId: "INV-001" },
  { id: "bl2", userId: "u2", swapId: "sw2", amount: 4.99, status: "Paid", timestamp: "2025-02-26T14:00:00Z", invoiceId: "INV-002" },
  { id: "bl3", userId: "u1", swapId: "sw3", amount: 4.99, status: "Paid", timestamp: "2025-02-20T09:15:00Z", invoiceId: "INV-003" },
  { id: "bl4", userId: "u3", swapId: "sw4", amount: 4.99, status: "Unpaid", timestamp: "2025-02-24T16:45:00Z", invoiceId: "INV-004" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", message: "Battery charge is below 50%. Consider swapping soon.", readStatus: false, timestamp: "2025-02-27T08:00:00Z", type: "warning" },
  { id: "n2", userId: "u1", message: "Swap completed successfully! New battery B3 installed.", readStatus: true, timestamp: "2025-02-25T10:31:00Z", type: "success" },
  { id: "n3", userId: "u1", message: "Payment of $4.99 confirmed for swap INV-001.", readStatus: true, timestamp: "2025-02-25T10:32:00Z", type: "info" },
  { id: "n4", userId: "u2", message: "Battery charge is at 67%. Running normally.", readStatus: false, timestamp: "2025-02-27T08:00:00Z", type: "info" },
];

// Analytics data for charts
export const dailySwapData = [
  { day: "Mon", swaps: 12, revenue: 59.88 },
  { day: "Tue", swaps: 19, revenue: 94.81 },
  { day: "Wed", swaps: 8, revenue: 39.92 },
  { day: "Thu", swaps: 15, revenue: 74.85 },
  { day: "Fri", swaps: 22, revenue: 109.78 },
  { day: "Sat", swaps: 28, revenue: 139.72 },
  { day: "Sun", swaps: 16, revenue: 79.84 },
];

export const batteryHealthDistribution = [
  { range: "90-100%", count: 4 },
  { range: "70-89%", count: 4 },
  { range: "50-69%", count: 1 },
  { range: "30-49%", count: 2 },
  { range: "0-29%", count: 1 },
];
