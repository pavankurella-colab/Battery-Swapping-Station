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
import CustomerDashboard from "@/pages/customer/CustomerDashboard";
import StationDashboard from "@/pages/station/StationDashboard";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import NotFound from "./pages/NotFound";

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
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />

              {/* Customer Routes */}
              <Route element={<ProtectedRoute allowedRoles={["customer"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/customer" element={<CustomerDashboard />} />
                <Route path="/customer/battery" element={<CustomerDashboard />} />
                <Route path="/customer/stations" element={<CustomerDashboard />} />
                <Route path="/customer/swaps" element={<CustomerDashboard />} />
                <Route path="/customer/billing" element={<CustomerDashboard />} />
                <Route path="/customer/notifications" element={<CustomerDashboard />} />
              </Route>

              {/* Station Owner Routes */}
              <Route element={<ProtectedRoute allowedRoles={["station_owner"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/station" element={<StationDashboard />} />
                <Route path="/station/inventory" element={<StationDashboard />} />
                <Route path="/station/swaps" element={<StationDashboard />} />
                <Route path="/station/customers" element={<StationDashboard />} />
                <Route path="/station/billing" element={<StationDashboard />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout /></ProtectedRoute>}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/stations" element={<AdminDashboard />} />
                <Route path="/admin/batteries" element={<AdminDashboard />} />
                <Route path="/admin/analytics" element={<AdminDashboard />} />
                <Route path="/admin/security" element={<AdminDashboard />} />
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
