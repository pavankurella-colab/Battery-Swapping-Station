import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";
import Login from "@/pages/Login";
import Index from "@/pages/Index";
import Profile from "@/pages/Profile";
import NotFound from "./pages/NotFound";

// Customer pages
import CustomerDashboard from "@/pages/customer/CustomerDashboard";
import MyBattery from "@/pages/customer/MyBattery";
import NearbyStations from "@/pages/customer/NearbyStations";
import SwapHistory from "@/pages/customer/SwapHistory";
import CustomerBilling from "@/pages/customer/CustomerBilling";
import Notifications from "@/pages/customer/Notifications";

// Station Owner pages
import StationDashboard from "@/pages/station/StationDashboard";
import StationInventory from "@/pages/station/StationInventory";
import StationSwapRequests from "@/pages/station/StationSwapRequests";
import StationCustomers from "@/pages/station/StationCustomers";
import StationBilling from "@/pages/station/StationBilling";

// Admin pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminStations from "@/pages/admin/AdminStations";
import AdminBatteries from "@/pages/admin/AdminBatteries";
import AdminAnalytics from "@/pages/admin/AdminAnalytics";
import AdminSecurity from "@/pages/admin/AdminSecurity";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <DataProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />

              {/* Customer Routes */}
              <Route element={<ProtectedRoute allowedRoles={["customer"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/customer" element={<CustomerDashboard />} />
                <Route path="/customer/battery" element={<MyBattery />} />
                <Route path="/customer/stations" element={<NearbyStations />} />
                <Route path="/customer/swaps" element={<SwapHistory />} />
                <Route path="/customer/billing" element={<CustomerBilling />} />
                <Route path="/customer/notifications" element={<Notifications />} />
                <Route path="/customer/profile" element={<Profile />} />
              </Route>

              {/* Station Owner Routes */}
              <Route element={<ProtectedRoute allowedRoles={["station_owner"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/station" element={<StationDashboard />} />
                <Route path="/station/inventory" element={<StationInventory />} />
                <Route path="/station/swaps" element={<StationSwapRequests />} />
                <Route path="/station/customers" element={<StationCustomers />} />
                <Route path="/station/billing" element={<StationBilling />} />
                <Route path="/station/profile" element={<Profile />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/stations" element={<AdminStations />} />
                <Route path="/admin/batteries" element={<AdminBatteries />} />
                <Route path="/admin/analytics" element={<AdminAnalytics />} />
                <Route path="/admin/security" element={<AdminSecurity />} />
                <Route path="/admin/profile" element={<Profile />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </DataProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
